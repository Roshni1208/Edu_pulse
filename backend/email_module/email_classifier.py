
def classify_email(subject, body):

    text = (subject + " " + body).lower()

    if any(word in text for word in ["urgent", "immediately", "asap"]):
        return "Urgent"

    elif any(word in text for word in ["meeting", "schedule", "appointment"]):
        return "Meeting"

    elif any(word in text for word in ["exam", "marks", "assignment", "academic"]):
        return "Academic"

    elif any(word in text for word in ["leave", "salary", "administration"]):
        return "Administrative"

    else:
        return "General"

if __name__ == "__main__":

    subject = "Internal Assessment Marks Submission"

    body = "All faculty members should submit their marks before Friday."

    category = classify_email(subject, body)

    print("EMAIL MANAGEMENT SYSTEM")
    print("-----------------------")
    print("Subject:", subject)
    print("Category:", category)