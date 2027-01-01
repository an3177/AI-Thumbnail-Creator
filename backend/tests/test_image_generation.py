import asyncio
from sqlalchemy.pool import StaticPool
from sqlmodel import SQLModel, Session, create_engine

from backend.models import Job, Thumbnail
from backend.services import generator

def test_generate_single_thumbnail_upload(monkeypatch):
    test_engine=create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(test_engine)
    with Session(test_engine) as session:
        job = Job(
            prompt="A test thumbnail",
            headshot_url = "https://example.com/headshot.png",
        )
        session.add(job)
        session.commit()

        thumbnail = Thumbnail(job_id=job.id, style_name="minimalist")
        session.add(thumbnail)
        session.commit()

        thumbnail_id = thumbnail.id
        job_id = job.id

    async def fake_generate_thumbnail(prompt, style_prompt, headshot_url):
        assert prompt == "A test thumbnail"
        assert style_prompt == "Clean, simple design"
        assert headshot_url == "https://example.com/headshot.png"
        return b"fake image bytes"

    def fake_upload_file(*, file_bytes, file_name, folder):
        assert file_bytes == b"fake image bytes"
        assert file_name == f"{thumbnail_id}.png"
        assert folder == f"thumbnails/{job_id}/"
        return "https://example.com/generated-thumbnail.png"

    monkeypatch.setattr(generator, "engine", test_engine)
    monkeypatch.setattr(generator, "generate_thumbnail", fake_generate_thumbnail)
    monkeypatch.setattr(generator, "upload_file", fake_upload_file)
    
    asyncio.run(generator.generate_single_thumbnail(
        thumbnail_id=thumbnail_id,
        prompt="A test thumbnail",
        headshot_url="https://example.com/headshot.png",
    ))

    with Session(test_engine) as session:
        saved_thumbnail = session.get(Thumbnail, thumbnail_id)

    assert saved_thumbnail is not None
    assert saved_thumbnail.status == "uploaded"
    assert (
        saved_thumbnail.imagekit_url
        == "https://example.com/generated-thumbnail.png"
    )
    assert saved_thumbnail.error_message is None
