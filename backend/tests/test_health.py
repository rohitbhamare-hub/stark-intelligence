"""Tests for the health check and API documentation endpoints."""

from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_health_check() -> None:
    """GET /health returns status ok and project name."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "project": "Stark Intelligence",
    }


def test_swagger_docs_accessible() -> None:
    """GET /docs returns the Swagger UI page."""
    response = client.get("/docs")
    assert response.status_code == 200
