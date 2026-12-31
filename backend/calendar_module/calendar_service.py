
from datetime import datetime, timezone

from googleapiclient.discovery import build
from calendar_module.auth import get_google_credentials


def get_calendar_service():

    credentials = get_google_credentials()

    service = build(
        "calendar",
        "v3",
        credentials=credentials
    )

    return service


def get_upcoming_events():

    service = get_calendar_service()

    events_result = service.events().list(
        calendarId="primary",
        timeMin=datetime.now(timezone.utc).isoformat(),
        maxResults=10,
        singleEvents=True,
        orderBy="startTime"
    ).execute()

    events = events_result.get("items", [])

    return events
def create_calendar_event(summary, description, start_time, end_time):

    service = get_calendar_service()

    event = {
        "summary": summary,
        "description": description,
        "start": {
            "dateTime": start_time,
            "timeZone": "Asia/Kolkata"
        },
        "end": {
            "dateTime": end_time,
            "timeZone": "Asia/Kolkata"
        }
    }

    created_event = service.events().insert(
        calendarId="primary",
        body=event
    ).execute()

    return created_event