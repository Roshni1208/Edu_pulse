from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build

SCOPES = ["https://www.googleapis.com/auth/calendar.events"]

def main():
    flow = InstalledAppFlow.from_client_secrets_file(
        "credentials.json", SCOPES
    )

    credentials = flow.run_local_server(port=0)

    service = build("calendar", "v3", credentials=credentials)

    print("Google Calendar connected successfully!")

    events = service.events().list(
        calendarId="primary",
        maxResults=10,
        singleEvents=True,
        orderBy="startTime"
    ).execute()

    for event in events.get("items", []):
        print(event.get("summary", "No title"))

if __name__ == "__main__":
    main()
