
def generate_reply(subject, body):

    text = (subject + " " + body).lower()

    if "meeting" in text:
        reply = """
Dear Sir/Madam,

Thank you for informing me about the meeting.

I acknowledge the schedule and will attend the meeting.

Regards,
Faculty Member
"""

    elif "submission" in text or "submit" in text:
        reply = """
Dear Sir/Madam,

Thank you for the reminder.

I acknowledge the submission request and will complete it
within the specified deadline.

Regards,
Faculty Member
"""

    elif "urgent" in text:
        reply = """
Dear Sir/Madam,

I have received your urgent email.

I will review the matter and take the necessary action
as soon as possible.

Regards,
Faculty Member
"""

    else:
        reply = """
Dear Sir/Madam,

Thank you for your email.

I have received your message and will get back to you
if any further information is required.

Regards,
Faculty Member
"""

    return reply


if __name__ == "__main__":

    subject = "Internal Assessment Marks Submission"

    body = "Please submit the internal assessment marks."

    result = generate_reply(subject, body)

    print("SUGGESTED EMAIL REPLY")
    print("----------------------")
    print(result)
