from django.apps import AppConfig


class CoreConfig(AppConfig):
    """Cross-cutting utilities (health checks, shared helpers)."""

    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.core"
    label = "core"
