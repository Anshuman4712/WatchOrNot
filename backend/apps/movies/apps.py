from django.apps import AppConfig


class MoviesConfig(AppConfig):
    """Movie discovery backed by TMDB (lists, genres, discover filters)."""

    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.movies"
    label = "movies"
