import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from sqlalchemy.pool import StaticPool
from sqlmodel import SQLModel, Session,  create_engine, select

import backend.routes as routes
from backend.database import get_session
from backend.models import Job, Thumbnail

@pytest.fixture
def test_engine():
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool
    )
    SQLModel.metadata.create_all(engine)
    yield engine
    engine.dispose()

@pytest.fixture
def client(test_engine):
    app = FastAPI()
    app.include_router(routes.router)

    def get_test_session():
        with Session(test_engine) as session:
            yield session

    app.dependency_overrides[get_session] = get_test_session

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()

def test_create_job_saves_job_and_thumbnails(client, test_engine, monkeypatch):
    async def fake_process_job(job_id):
        pass

    monkeypatch.setattr(routes, "process_job", fake_process_job)

    response = client.post(
        "api/jobs",
        json = {
            "prompt": "A test thumbnail",
            "num_thumbnails": 2,
            "headshot_url": "https://example.com/headshot.png"
        },
    )

    assert response.status_code == 200
    job_id = response.json()["job_id"]

    with Session(test_engine) as session:
        job = session.get(Job, job_id)
        thumbnails = session.exec(
            select(Thumbnail).where(Thumbnail.job_id == job_id)
        ).all()

    assert job is not None
    assert job.prompt == "A test thumbnail"
    assert len(thumbnails) == 2
    assert {thumbnail.style_name for thumbnail in thumbnails} == set(
        routes.STYLE_ORDER[:2]
    )

@pytest.mark.parametrize("count", [0,4])
def test_create_job_rejects_invalid_thumbail_count(client, count):
    response = client.post(
        "/api/jobs",
        json={
            "prompt": "A test thumbnail",
            "num_thumbnails": count,
            "headshot_url": "https://example.com/headshot.png",
        },
    )

    assert response.status_code == 400


def test_get_job_returns_saved_job(client, test_engine):
    with Session(test_engine) as session:
        job = Job(
            prompt="Saved prompt",
            headshot_url="https://example.com/headshot.png",
        )
        session.add(job)
        session.commit()
        job_id = job.id

    response = client.get(f"/api/jobs/{job_id}")

    assert response.status_code == 200
    assert response.json()["id"] == job_id
    assert response.json()["prompt"] == "Saved prompt"

def test_get_unknown_job_returns_404(client):
    response = client.get("/api/jobs/not-a-real-job")

    assert response.status_code == 404

def test_upload_headshot_uses_imagekit_mock(client, monkeypatch):
    uploaded = {}

    def fake_upload_file(**kwargs):
        uploaded.update(kwargs)
        return "https://example.com/uploaded-headshot.png"

    monkeypatch.setattr(routes, "upload_file", fake_upload_file)

    response = client.post(
        "/api/upload-headshot",
        files={"file": ("headshot.png", b"test image bytes", "image/png")},
    )

    assert response.status_code == 200
    assert response.json() == {
        "url": "https://example.com/uploaded-headshot.png"
    }
    assert uploaded["file_bytes"] == b"test image bytes"
    assert uploaded["file_name"] == "headshot.png"
    assert uploaded["folder"] == "/headshots"