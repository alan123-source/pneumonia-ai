from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship

from app.database.base import Base


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    case_id = Column(
        Integer,
        ForeignKey("screening_cases.id"),
        nullable=False,
        unique=True
    )

    predicted_class = Column(
        String(50),
        nullable=False
    )

    confidence = Column(
        Float,
        nullable=False
    )

    severity = Column(
        String(30),
        nullable=True
    )

    model_name = Column(
        String(100),
        nullable=False
    )

    case = relationship(
        "ScreeningCase",
        back_populates="prediction"
    )