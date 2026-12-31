from sqlmodel import SQLModel, Session, create_engine, select

from backend.models import Job, Thumbnail
from backend.config import DATABASE_URL
def test_job_and_thumbnail_are_saved():
    engine = create_engine(DATABASE_URL)
    SQLModel.metadata.create_all(engine)

    with Session(engine) as session:
        job = Job(prompt="Test prompt", headshot_url="https://example.com/photo.png")
        session.add(job)
        session.commit()

        thumbnail = Thumbnail(job_id=job.id, style_name="minimalist")
        session.add(thumbnail)
        session.commit()

        saved = session.exec(
            select(Thumbnail).where(Thumbnail.job_id == job.id)
        ).first()

        assert saved is not None
        assert saved.style_name == "minimalist"