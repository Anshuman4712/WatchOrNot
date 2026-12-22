"""Validation of query parameters and shaping of TMDB responses."""

from __future__ import annotations

from datetime import date
from typing import Any

from rest_framework import serializers

from .tmdb import MAX_PAGE, image_url

POSTER_SIZE = "w342"
BACKDROP_SIZE = "w1280"

# Friendly sort keys -> TMDB discover parameters. Rating and date sorts add a
# vote floor so obscure titles with one or two votes don't dominate.
SORT_OPTIONS: dict[str, dict[str, Any]] = {
    "popular": {"sort_by": "popularity.desc"},
    "top_rated": {"sort_by": "vote_average.desc", "vote_count.gte": 2000},
    "newest": {"sort_by": "primary_release_date.desc", "vote_count.gte": 20},
    "oldest": {"sort_by": "primary_release_date.asc", "vote_count.gte": 50},
}

MIN_YEAR = 1900


def _release_year(release_date: str | None) -> int | None:
    if release_date and len(release_date) >= 4 and release_date[:4].isdigit():
        return int(release_date[:4])
    return None


def movie_summary(raw: dict[str, Any]) -> dict[str, Any]:
    """Reduce a TMDB movie list item to the fields the frontend uses."""
    release_date = raw.get("release_date") or None
    vote_count = raw.get("vote_count") or 0
    vote_average = raw.get("vote_average")
    return {
        "id": raw["id"],
        "title": raw.get("title") or raw.get("original_title") or "Untitled",
        "overview": raw.get("overview") or "",
        "poster_url": image_url(raw.get("poster_path"), POSTER_SIZE),
        "backdrop_url": image_url(raw.get("backdrop_path"), BACKDROP_SIZE),
        "release_date": release_date,
        "release_year": _release_year(release_date),
        # A 0.0 average with no votes means "not rated yet", not a bad film.
        "rating": round(vote_average, 1) if vote_count and vote_average is not None else None,
        "vote_count": vote_count,
        "genre_ids": raw.get("genre_ids") or [],
    }


def movie_page(raw: dict[str, Any]) -> dict[str, Any]:
    """Shape a paginated TMDB list response."""
    return {
        "page": raw.get("page", 1),
        "total_pages": min(raw.get("total_pages", 0), MAX_PAGE),
        "total_results": raw.get("total_results", 0),
        "results": [movie_summary(item) for item in raw.get("results", []) if item.get("id")],
    }


class PageQuerySerializer(serializers.Serializer):
    page = serializers.IntegerField(min_value=1, max_value=MAX_PAGE, default=1)


class TrendingQuerySerializer(PageQuerySerializer):
    window = serializers.ChoiceField(choices=["day", "week"], default="week")


class DiscoverQuerySerializer(PageQuerySerializer):
    sort = serializers.ChoiceField(choices=list(SORT_OPTIONS), default="popular")
    genre = serializers.IntegerField(min_value=1, required=False)
    year = serializers.IntegerField(min_value=MIN_YEAR, required=False)
    min_rating = serializers.IntegerField(min_value=1, max_value=9, required=False)

    def validate_year(self, value: int) -> int:
        if value > date.today().year + 5:
            raise serializers.ValidationError("Year is too far in the future.")
        return value

    def to_tmdb_params(self) -> dict[str, Any]:
        """TMDB /discover/movie parameters for the validated filters."""
        data = self.validated_data
        params: dict[str, Any] = {
            "page": data["page"],
            "include_adult": "false",
            "include_video": "false",
            **SORT_OPTIONS[data["sort"]],
        }
        if data["sort"] == "newest" and "year" not in data:
            # Without a cap TMDB lists films announced for years from now.
            params["primary_release_date.lte"] = date.today().isoformat()
        if "genre" in data:
            params["with_genres"] = data["genre"]
        if "year" in data:
            params["primary_release_year"] = data["year"]
        if "min_rating" in data:
            params["vote_average.gte"] = data["min_rating"]
            params["vote_count.gte"] = max(params.get("vote_count.gte", 0), 50)
        return params
