import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from typing import Generator

# Import test client and db session from conftest
from .conftest import app, get_db

# Create test client instance
client = TestClient(app)

@pytest.fixture
def test_client():
    return client

@pytest.fixture
def test_session(db_session):
    return db_session

def test_create_recipe(test_client):
    response = test_client.post(
        "/recipes/",
        json={
            "title": "Test Recipe",
            "description": "Test Description",
            "ingredients": ["ingredient1", "ingredient2"],
            "instructions": ["step1", "step2"]
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test Recipe"

def test_get_recipes(test_client):
    response = test_client.get("/recipes/")
    assert response.status_code == 200
    assert isinstance(response.json(), list)