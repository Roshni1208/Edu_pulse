
def detect_priority(subject, body):

    text = (subject + " " + body).lower()

    high_words = [
        "urgent", "immediately", "asap",
        "deadline today", "emergency"
    ]

    medium_words = [
        "meeting", "submission", "tomorrow",
        "deadline", "important"
    ]

    if any(word in text for word in high_words):
        return "High"

    elif any(word in text for word in medium_words):
        return "Medium"

    else:
        return "Low"


if __name__ == "__main__":

    subject = "Urgent: Internal marks submission"

    body = "Please submit the marks immediately."

    priority = detect_priority(subject, body)

    print("EMAIL PRIORITY DETECTOR")
    print("-----------------------")
    print("Subject:", subject)
    print("Priority:", priority)
