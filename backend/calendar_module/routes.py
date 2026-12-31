
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session
from datetime import datetime

from calendar_module.calendar_service import (
    get_upcoming_events,
    create_calendar_event
)

from database.connection import get_db
from database.models import CalendarEvent as CalendarEventModel

router = APIRouter()


class CalendarEvent(BaseModel):
    summary: str
    description: str
    start_time: str
    end_time: str


@router.get("/events")
def get_events():

    events = get_upcoming_events()

    return {
        "status": "success",
        "total_events": len(events),
        "events": events
    }


@router.post("/events")
def add_event(
    event: CalendarEvent,
    db: Session = Depends(get_db)
):

    created_event = create_calendar_event(
        event.summary,
        event.description,
        event.start_time,
        event.end_time
    )

    db_event = CalendarEventModel(
        google_event_id=created_event["id"],
        summary=event.summary,
        description=event.description,
        start_time=datetime.fromisoformat(
            event.start_time.replace("Z", "+00:00")
        ),
        end_time=datetime.fromisoformat(
            event.end_time.replace("Z", "+00:00")
        )
    )

    db.add(db_event)
    db.commit()
    db.refresh(db_event)

    return {
        "status": "success",
        "message": "Calendar event created and saved successfully!",
        "event": created_event,
        "database_id": db_event.id
    }
