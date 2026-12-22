from unittest import mock

from django.db import DatabaseError
from django.test import SimpleTestCase, override_settings
from django.urls import reverse
from rest_framework.test import APIClient


class HealthCheckTests(SimpleTestCase):
    databases = {"default"}

    def setUp(self) -> None:
        self.client = APIClient()
        self.url = reverse("core:health")

    def test_url_is_under_api_prefix(self) -> None:
        self.assertEqual(self.url, "/api/health/")

    def test_returns_ok_when_database_is_reachable(self) -> None:
        response = self.client.get(self.url)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "ok")
        self.assertEqual(response.json()["database"], "ok")
        self.assertIn("version", response.json())

    def test_returns_503_when_database_is_unreachable(self) -> None:
        with mock.patch(
            "apps.core.views.connection.ensure_connection",
            side_effect=DatabaseError("down"),
        ):
            response = self.client.get(self.url)

        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json()["status"], "error")

    @override_settings(CORS_ALLOWED_ORIGINS=["http://localhost:5173"])
    def test_allows_configured_frontend_origin(self) -> None:
        response = self.client.get(self.url, HTTP_ORIGIN="http://localhost:5173")

        self.assertEqual(
            response.headers.get("Access-Control-Allow-Origin"),
            "http://localhost:5173",
        )

    @override_settings(CORS_ALLOWED_ORIGINS=["http://localhost:5173"])
    def test_rejects_unknown_origin(self) -> None:
        response = self.client.get(self.url, HTTP_ORIGIN="https://evil.example")

        self.assertNotIn("Access-Control-Allow-Origin", response.headers)
