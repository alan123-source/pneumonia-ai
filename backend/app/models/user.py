from datetime import datetime

from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship

from app.database.base import Base


class User(Base):
    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(255),
        unique=True,
        nullable=False,
        index=True
    )

    password_hash = Column(
        String(255),
        nullable=False
    )

    role = Column(
        String(30),
        nullable=False,
        default="screening_user"
    )

    account_status = Column(
        String(30),
        nullable=False,
        default="active"
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    # User → Screening Cases
    screening_cases = relationship(
        "ScreeningCase",
        back_populates="user"
    )

    # User → Practitioner Verification
    practitioner_verifications = relationship(
        "PractitionerVerification",
        foreign_keys="PractitionerVerification.user_id",
        back_populates="user"
    )