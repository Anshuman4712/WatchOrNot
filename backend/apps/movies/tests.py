from io import BytesIO
from unittest.mock import patch
from urllib.error import HTTPError, URLError

from django.core.cache import cache
from django.test import SimpleTestCase, override_settings
from django.urls import reverse
from rest_framework.test import APIClient

from . import tmdb
from .serializers import movie_summary

RAW_MOVIE = {
    "id": 550,
    "title": "Fight Club",
    "overview": "An insomniac office worker...",
    "poster_path": "/poster.jpg",
    "backdrop_path": "/backdrop.jpg",
    "release_date": "1999-10-15",
    "vote_average": 8.438,
    "vote_count": 30000,
    "genre_ids": [18],
}
RAW_PAGE = {"page": 1, "total_pages": 900, "total_results": 18000, "results": [RAW_MOVIE]}


class MovieSummaryTests(SimpleTestCase):
    def test_shapes_tmdb_item(self):
        movie = movie_summary(RAW_MOVIE)
        self.assertEqual(movie["poster_url"], "https://image.tmdb.org/t/p/w342/poster.jpg")
        self.assertEqual(movie["backdrop_url"], "https://image.tmdb.org/t/p/w1280/backdrop.jpg")
        self.assertEqual(movie["release_year"], 1999)
        self.assertEqual(movie["rating"], 8.4)

    def test_missing_values_become_null(self):
        movie = movie_summary({"id": 1, "title": "New", "vote_average": 0, "vote_count": 0, "release_date": ""})
        self.assertIsNone(movie["poster_url"])
        self.assertIsNone(movie["release_year"])
        self.assertIsNone(movie["release_date"])
        self.assertIsNone(movie["rating"])


@override_settings(TMDB_API_KEY="test-key")
class DiscoveryEndpointTests(SimpleTestCase):
    def setUp(self):
        self.client = APIClient()
        patcher = patch("apps.movies.views.tmdb.fetch", return_value=RAW_PAGE)
        self.fetch = patcher.start()
        self.addCleanup(patcher.stop)

    def test_list_endpoints(self):
        for name, path in [
            ("movies:popular", "/movie/popular"),
            ("movies:trending", "/trending/movie/week"),
        ]:
            with self.subTest(name=name):
                response = self.client.get(reverse(name), {"page": 2})
                self.assertEqual(response.status_code, 200)
                self.fetch.assert_called_with(path, {"page": 2})
                body = response.json()
                self.assertEqual(body["total_pages"], 500)  # capped at TMDB's limit
                self.assertEqual(body["results"][0]["title"], "Fight Club")

    def test_upcoming_only_unreleased(self):
        from datetime import date, timedelta

        tomorrow = (date.today() + timedelta(days=1)).isoformat()
        released = {**RAW_MOVIE, "id": 1, "release_date": date.today().isoformat()}
        unreleased = {**RAW_MOVIE, "id": 2, "release_date": tomorrow}
        undated = {**RAW_MOVIE, "id": 3, "release_date": ""}
        self.fetch.return_value = {**RAW_PAGE, "results": [released, unreleased, undated]}

        body = self.client.get(reverse("movies:upcoming"), {"page": 2}).json()
        path, params = self.fetch.call_args.args
        self.assertEqual(path, "/discover/movie")
        self.assertEqual(params["primary_release_date.gte"], tomorrow)
        self.assertEqual(params["sort_by"], "popularity.desc")
        self.assertEqual(params["page"], 2)
        self.assertEqual([m["id"] for m in body["results"]], [2])

    def test_trending_day_window(self):
        self.client.get(reverse("movies:trending"), {"window": "day"})
        self.fetch.assert_called_with("/trending/movie/day", {"page": 1})

    def test_invalid_page_is_rejected(self):
        for page in ["0", "501", "abc"]:
            with self.subTest(page=page):
                response = self.client.get(reverse("movies:popular"), {"page": page})
                self.assertEqual(response.status_code, 400)
        self.fetch.assert_not_called()

    def test_discover_maps_filters(self):
        response = self.client.get(
            reverse("movies:discover"), {"sort": "top_rated", "genre": 28, "year": 2010, "min_rating": 7}
        )
        self.assertEqual(response.status_code, 200)
        path, params = self.fetch.call_args.args
        self.assertEqual(path, "/discover/movie")
        self.assertEqual(params["sort_by"], "vote_average.desc")
        self.assertEqual(params["with_genres"], 28)
        self.assertEqual(params["primary_release_year"], 2010)
        self.assertEqual(params["vote_average.gte"], 7)
        self.assertEqual(params["vote_count.gte"], 2000)
        self.assertEqual(params["include_adult"], "false")

    def test_discover_newest_caps_release_date(self):
        self.client.get(reverse("movies:discover"), {"sort": "newest"})
        self.assertIn("primary_release_date.lte", self.fetch.call_args.args[1])

    def test_discover_rejects_bad_filters(self):
        for params in [{"sort": "random"}, {"min_rating": 11}, {"year": 1800}, {"genre": "x"}]:
            with self.subTest(params=params):
                self.assertEqual(self.client.get(reverse("movies:discover"), params).status_code, 400)

    def test_featured_is_top_five_with_backdrops_and_cached(self):
        cache.delete("movies:featured")
        self.addCleanup(cache.delete, "movies:featured")
        no_backdrop = {**RAW_MOVIE, "id": 1, "backdrop_path": None}
        others = [{**RAW_MOVIE, "id": 100 + i} for i in range(7)]
        self.fetch.return_value = {**RAW_PAGE, "results": [no_backdrop, *others]}

        body = self.client.get(reverse("movies:featured")).json()
        self.fetch.assert_called_once_with("/trending/movie/day", {"page": 1})
        self.assertEqual([m["id"] for m in body["results"]], [100, 101, 102, 103, 104])
        self.assertIn("updated_at", body)

        self.client.get(reverse("movies:featured"))
        self.assertEqual(self.fetch.call_count, 1)  # second request served from cache

    def test_genres(self):
        self.fetch.return_value = {"genres": [{"id": 28, "name": "Action"}]}
        response = self.client.get(reverse("movies:genres"))
        self.assertEqual(response.json(), {"results": [{"id": 28, "name": "Action"}]})

    def test_tmdb_failure_returns_502(self):
        self.fetch.side_effect = tmdb.TMDBError("down")
        response = self.client.get(reverse("movies:popular"))
        self.assertEqual(response.status_code, 502)
        self.assertIn("detail", response.json())


class TMDBClientTests(SimpleTestCase):
    @override_settings(TMDB_API_KEY="")
    def test_missing_key(self):
        with self.assertRaises(tmdb.TMDBNotConfigured):
            tmdb.fetch("/movie/popular")

    @override_settings(TMDB_API_KEY="")
    def test_missing_key_returns_503(self):
        response = APIClient().get(reverse("movies:popular"))
        self.assertEqual(response.status_code, 503)

    @override_settings(TMDB_API_KEY="v3key")
    @patch("apps.movies.tmdb.urlopen")
    def test_v3_key_sent_as_query_param(self, urlopen):
        urlopen.return_value.__enter__.return_value = BytesIO(b'{"ok": true}')
        self.assertEqual(tmdb.fetch("/movie/popular", {"page": 3}), {"ok": True})
        request = urlopen.call_args.args[0]
        self.assertIn("api_key=v3key", request.full_url)
        self.assertIn("page=3", request.full_url)
        self.assertIsNone(request.get_header("Authorization"))

    @override_settings(TMDB_API_KEY="eyJtoken")
    @patch("apps.movies.tmdb.urlopen")
    def test_v4_token_sent_as_bearer(self, urlopen):
        urlopen.return_value.__enter__.return_value = BytesIO(b"{}")
        tmdb.fetch("/movie/popular")
        request = urlopen.call_args.args[0]
        self.assertEqual(request.get_header("Authorization"), "Bearer eyJtoken")
        self.assertNotIn("api_key", request.full_url)

    @override_settings(TMDB_API_KEY="k")
    @patch("apps.movies.tmdb.urlopen")
    def test_network_and_http_errors_raise_tmdb_error(self, urlopen):
        for error in [URLError("timed out"), TimeoutError(), HTTPError("u", 401, "no", {}, None)]:
            with self.subTest(error=type(error).__name__):
                urlopen.side_effect = error
                with self.assertRaises(tmdb.TMDBError):
                    tmdb.fetch("/movie/popular")
