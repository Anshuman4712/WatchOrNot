"""Read-only discovery endpoints that proxy TMDB so the key stays server-side."""

from __future__ import annotations

from datetime import date, timedelta
from typing import Any

from django.core.cache import cache
from django.utils import timezone

from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView

from . import tmdb
from .serializers import (
    DiscoverQuerySerializer,
    PageQuerySerializer,
    TrendingQuerySerializer,
    movie_page,
)


class TMDBView(APIView):
    """Base view: public, unauthenticated, maps TMDB failures to clean errors."""

    permission_classes = [AllowAny]
    authentication_classes: list = []

    def handle_exception(self, exc: Exception) -> Response:
        if isinstance(exc, tmdb.TMDBNotConfigured):
            return Response(
                {"detail": "Movie data is unavailable: the server has no TMDB API key."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )
        if isinstance(exc, tmdb.TMDBError):
            return Response(
                {"detail": "Movie data is temporarily unavailable. Please try again."},
                status=status.HTTP_502_BAD_GATEWAY,
            )
        return super().handle_exception(exc)

    def validated(self, serializer_class: type, request: Request) -> Any:
        serializer = serializer_class(data=request.query_params)
        serializer.is_valid(raise_exception=True)
        return serializer


class MovieListView(TMDBView):
    """A fixed TMDB list such as popular or top rated. Set ``tmdb_path``."""

    tmdb_path = ""

    def get(self, request: Request) -> Response:
        query = self.validated(PageQuerySerializer, request)
        raw = tmdb.fetch(self.tmdb_path, {"page": query.validated_data["page"]})
        return Response(movie_page(raw))


class PopularMoviesView(MovieListView):
    tmdb_path = "/movie/popular"


class UpcomingMoviesView(TMDBView):
    """Movies that have not been released anywhere yet, most anticipated first.

    TMDB's own /movie/upcoming list covers a rolling window that includes
    films released weeks or months ago, so it is not used here.
    """

    def get(self, request: Request) -> Response:
        query = self.validated(PageQuerySerializer, request).validated_data
        tomorrow = date.today() + timedelta(days=1)
        raw = tmdb.fetch(
            "/discover/movie",
            {
                "page": query["page"],
                "sort_by": "popularity.desc",
                "primary_release_date.gte": tomorrow.isoformat(),
                "include_adult": "false",
                "include_video": "false",
            },
        )
        page = movie_page(raw)
        # Belt and braces: drop anything TMDB still dates today or earlier.
        page["results"] = [m for m in page["results"] if m["release_date"] and m["release_date"] >= tomorrow.isoformat()]
        return Response(page)


class TrendingMoviesView(TMDBView):
    def get(self, request: Request) -> Response:
        query = self.validated(TrendingQuerySerializer, request).validated_data
        raw = tmdb.fetch(f"/trending/movie/{query['window']}", {"page": query["page"]})
        return Response(movie_page(raw))


class FeaturedMoviesView(TMDBView):
    """Top 5 movies trending today, for the homepage hero.

    The list is cached for 24 hours, so the hero changes once a day rather
    than on every visit (and TMDB is called at most once a day for it).
    """

    CACHE_KEY = "movies:featured"
    CACHE_SECONDS = 60 * 60 * 24
    COUNT = 5

    def get(self, request: Request) -> Response:
        payload = cache.get(self.CACHE_KEY)
        if payload is None:
            raw = tmdb.fetch("/trending/movie/day", {"page": 1})
            # Only movies with a backdrop look right in a full-width hero.
            movies = [m for m in movie_page(raw)["results"] if m["backdrop_url"]][: self.COUNT]
            payload = {"updated_at": timezone.now().isoformat(), "results": movies}
            if movies:
                cache.set(self.CACHE_KEY, payload, self.CACHE_SECONDS)
        return Response(payload)


class DiscoverMoviesView(TMDBView):
    """Filter and sort the TMDB catalogue (genre, year, minimum rating)."""

    def get(self, request: Request) -> Response:
        query = self.validated(DiscoverQuerySerializer, request)
        raw = tmdb.fetch("/discover/movie", query.to_tmdb_params())
        return Response(movie_page(raw))


class GenreListView(TMDBView):
    def get(self, request: Request) -> Response:
        raw = tmdb.fetch("/genre/movie/list")
        genres = [{"id": g["id"], "name": g["name"]} for g in raw.get("genres", [])]
        return Response({"results": genres})
