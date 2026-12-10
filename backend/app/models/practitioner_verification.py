from datetime import datetime

from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class PractitionerVerification(Base):
    __tablename__ = "practitioner_verifications"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    registration_number = Column(
        String(100),
        nullable=False
    )

    issuing_authority = Column(
        String(200),
        nullable=False
    )

    document_path = Column(
        String(500),
        nullable=False
    )

    verification_status = Column(
        String(30),
        nullable=False,
        default="pending"
    )

    reviewed_by = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=True
    )

    reviewed_at = Column(
        DateTime,
        nullable=True
    )

    admin_comments = Column(
        String(1000),
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    user = relationship(
        "User",
        foreign_keys=[user_id],
        back_populates="practitioner_verifications"
    )

    reviewer = relationship(
        "User",
        foreign_keys=[reviewed_by]
    )