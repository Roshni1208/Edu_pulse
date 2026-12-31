
def summarize_email(subject, body):

    sentences = body.split(".")

    summary = []

    for sentence in sentences:
        sentence = sentence.strip()

        if sentence:
            summary.append(sentence)

        if len(summary) == 2:
            break

    return " ".join(summary)


if __name__ == "__main__":

    subject = "Faculty Meeting Announcement"

    body = """
    All faculty members are informed that a department
    meeting will be held on Monday at 10 AM.
    Faculty members must bring their academic reports.
    The meeting will discuss examination schedules.
    """

    result = summarize_email(subject, body)

    print("EMAIL SUMMARIZER")
    print("----------------")
    print("Subject:", subject)
    print("Summary:", result)
