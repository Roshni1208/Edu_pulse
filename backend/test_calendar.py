from calendar_module.calendar_service import get_upcoming_events

events = get_upcoming_events()

print("\nUpcoming Calendar Events:\n")

if not events:
    print("No events found.")

else:
    for event in events:
        print("Event:", event.get("summary", "No title"))