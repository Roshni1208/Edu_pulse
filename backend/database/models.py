from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from database.connection import Base


class CalendarEvent(Base):

    __tablename__ = "calendar_events"

    id = Column(Integer, primary_key=True, index=True)

    google_event_id = Column(String, unique=True, nullable=True)

    summary = Column(String, nullable=False)

    description = Column(Text)

    start_time = Column(DateTime(timezone=True))

    end_time = Column(DateTime(timezone=True))

    created_at = Column(DateTime(timezone=True), server_default=func.now())