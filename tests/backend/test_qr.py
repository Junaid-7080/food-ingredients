import pytest
from fastapi.testclient import TestClient
from unittest.mock import patch

@pytest.fixture
def test_client(client):
    return client

def test_generate_qr(test_client):
    response = test_client.post("/qr/generate/", json={"data": "test data"})
    assert response.status_code == 200
    assert "qr_code" in response.json()
    assert "qr_code" in response.json()

def test_verify_qr(test_client):
    # First generate a QR code
    qr_data = "test data"
    generate_response = test_client.post("/qr/generate/", json={"data": qr_data})
    assert generate_response.status_code == 200
    qr_code = generate_response.json()["qr_code"]
    
    # Then verify it
    verify_response = test_client.post("/qr/verify/", json={"qr_code": qr_code})
    assert verify_response.status_code == 200
    assert verify_response.json()["data"] == qr_data