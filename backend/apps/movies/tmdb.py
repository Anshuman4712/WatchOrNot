"""
Minimal TMDB client.

The API key lives only on the server (``TMDB_API_KEY``). Both key styles are
supported: a v3 API key (sent as ``api_key``) or a v4 read access token
(a JWT starting with ``eyJ``, sent as a Bearer token).
"""

from __future__ import annotations

import json
import logging
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

from django.conf import settings

logger = logging.getLogger(__name__)

BASE_URL = "https://api.themoviedb.org/3"
IMAGE_BASE_URL = "https://image.tmdb.org/t/p"
# Per connection attempt; kept well under the frontend's 10 s request timeout.
TIMEOUT_SECONDS = 4

# TMDB never serves more than 500 pages for a list.
MAX_PAGE = 500


class TMDBError(Exception):
    """TMDB could not be reached or returned an error."""


class TMDBNotConfigured(TMDBError):
    """No TMDB API key is configured on the server."""


def fetch(path: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
    """GET a TMDB endpoint and return its decoded JSON body."""
    api_key = settings.TMDB_API_KEY
    if not api_key:
        raise TMDBNotConfigured("TMDB_API_KEY is not set")

    query: dict[str, Any] = {"language": "en-US", **(params or {})}
    headers = {"Accept": "application/json"}
    if api_key.startswith("eyJ"):
        headers["Authorization"] = f"Bearer {api_key}"
    else:
        query["api_key"] = api_key

    url = f"{BASE_URL}{path}?{urlencode(query)}"
    try:
        with urlopen(Request(url, headers=headers), timeout=TIMEOUT_SECONDS) as response:
            return json.load(response)
    except HTTPError as exc:
        # Never log the URL: it may contain the API key.
        logger.warning("TMDB %s returned HTTP %s", path, exc.code)
        raise TMDBError(f"TMDB returned HTTP {exc.code}") from exc
    except (URLError, TimeoutError, OSError, ValueError) as exc:
        logger.warning("TMDB %s request failed: %s", path, type(exc).__name__)
        raise TMDBError("TMDB could not be reached") from exc


def image_url(path: str | None, size: str) -> str | None:
    """Full image URL for a TMDB file path, or None when there is no image."""
    return f"{IMAGE_BASE_URL}/{size}{path}" if path else None
