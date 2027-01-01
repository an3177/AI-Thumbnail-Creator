import asyncio

import pytest
from sqlmodel import SQLModel, Session, create_engine

from backend.models import Job, Thumbnail
from backend.services import generator


@pytest.fixture
def process_test_engine(tmp_path, monkeypatch):
    database_path = tmp_path / "process_job.db"
    engine = create_engine(f"sqlite:///{database_path}")
    SQLModel.metadata.create_all(engine)
    monkeypatch.setattr(generator, "engine", engine)

    yield engine

    engine.dispose()


def create_job_with_thumbnails(engine):
    with Session(engine) as session:
        job = Job(
            prompt="A test thumbnail",
            num_thumbnails=2,
            headshot_url="https://example.com/headshot.png",
        )
        session.add(job)
        session.commit()

        thumbnails = [
            Thumbnail(job_id=job.id, style_name="minimalist"),
            Thumbnail(job_id=job.id, style_name="cinematic"),
        ]
        session.add_all(thumbnails)
        session.commit()

        return job.id, [thumbnail.id for thumbnail in thumbnails]


def make_fake_thumbnail_generator(engine, result_status):
    async def fake_generate_single_thumbnail(
        thumbnail_id,
        prompt,
        headshot_url,
    ):
        with Session(engine) as session:
            thumbnail = session.get(Thumbnail, thumbnail_id)
            thumbnail.status = result_status
            if result_status == "error":
                thumbnail.error_message = "Mock generation failure"
            session.add(thumbnail)
            session.commit()

    return fake_generate_single_thumbnail


def test_process_job_completes_when_thumbnails_succeed(
    process_test_engine,
    monkeypatch,
):
    job_id, _ = create_job_with_thumbnails(process_test_engine)
    fake_generator = make_fake_thumbnail_generator(
        process_test_engine,
        "uploaded",
    )
    monkeypatch.setattr(generator, "generate_single_thumbnail", fake_generator)

    asyncio.run(generator.process_job(job_id))

    with Session(process_test_engine) as session:
        job = session.get(Job, job_id)

    assert job is not None
    assert job.status == "completed"


def test_process_job_fails_when_all_thumbnails_fail(
    process_test_engine,
    monkeypatch,
):
    job_id, _ = create_job_with_thumbnails(process_test_engine)
    fake_generator = make_fake_thumbnail_generator(
        process_test_engine,
        "error",
    )
    monkeypatch.setattr(generator, "generate_single_thumbnail", fake_generator)

    asyncio.run(generator.process_job(job_id))

    with Session(process_test_engine) as session:
        job = session.get(Job, job_id)

    assert job is not None
    assert job.status == "failed"