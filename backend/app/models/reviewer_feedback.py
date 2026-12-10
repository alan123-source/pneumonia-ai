from datetime import datetime

from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class ReviewerFeedback(Base):
    __tablename__ = "reviewer_feedback"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    case_id = Column(
        Integer,
        ForeignKey("screening_cases.id"),
        nullable=False
    )

    reviewer_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    decision = Column(
        String(30),
        nullable=False
    )

    comments = Column(
        String(1000),
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    case = relationship(
        "ScreeningCase",
        back_populates="reviewer_feedback"
    )

    reviewer = relationship(
        "User"
    )