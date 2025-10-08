import sys
from pathlib import Path
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from fastapi.testclient import TestClient
from typing import Generator
import os

# Get project paths
project_root = Path(__file__).parent.parent.parent.absolute()
backend_dir = project_root / "backend"
backend_app_dir = backend_dir / "app"

# Ensure backend/app is in Python path
os.environ["PYTHONPATH"] = str(backend_dir)
sys.path.insert(0, str(backend_dir))

# Now we can import app modules
from app.main import app  # type: ignore
from app.database.db import Base, get_db  # type: ignore

# Test database URL
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

# Create test database engine
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})

# Create test session
TestSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

@pytest.fixture(scope="function")
def test_db():
    # Create tables
    Base.metadata.create_all(bind=engine)
    try:
        yield engine
    finally:
        # Drop tables after test
        Base.metadata.drop_all(bind=engine)

@pytest.fixture(scope="function")
def db_session(test_db):
    # Create a new session for a test
    session = TestSessionLocal()
    try:
        yield session
    finally:
        session.close()

@pytest.fixture(scope="function")
def client(db_session):
    # Override the get_db dependency
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    return TestClient(app)