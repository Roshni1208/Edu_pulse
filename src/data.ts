export type Task = { id: number; title: string; due: string; priority: 'High' | 'Medium' | 'Low'; reminder: string; done: boolean }
const d = (off: number) => { const x = new Date(); x.setDate(x.getDate() + off); return x.toISOString().slice(0, 10) }
export const today = d(0)
export const initialTasks: Task[] = [
  { id: 1, title: 'Submit internal marks for CSE-B (Sem 5)', due: d(0), priority: 'High', reminder: '10 min before', done: false },
  { id: 2, title: 'Review Unit 3 question paper draft', due: d(0), priority: 'Medium', reminder: '1 hour before', done: false },
  { id: 3, title: 'Mentor meeting - final-year project batch', due: d(0), priority: 'Medium', reminder: '30 min before', done: true },
  { id: 4, title: 'Upload NAAC criterion 2 evidence', due: d(-2), priority: 'High', reminder: '1 day before', done: false },
  { id: 5, title: 'Approve lab equipment requisition', due: d(-1), priority: 'Low', reminder: 'None', done: false },
  { id: 6, title: 'Prepare department timetable for next semester', due: d(3), priority: 'Medium', reminder: '1 day before', done: false },
  { id: 7, title: 'Faculty development programme registration', due: d(6), priority: 'Low', reminder: 'None', done: false },
  { id: 8, title: 'Send attendance shortage list to HOD', due: d(-4), priority: 'Medium', reminder: 'None', done: true },
]
export type Email = { id: number; from: string; role: string; subject: string; preview: string; time: string; cat: 'Important' | 'Students' | 'Administration' | 'Meetings'; unread?: boolean; body: string[]; summary: string[] }
export const emails: Email[] = [
  { id: 1, from: 'Dr. R. Venkatesh', role: 'Principal', subject: 'NAAC peer team visit - preparation schedule', preview: 'Please ensure all departmental files are ready by 28th...', time: '8:12 AM', cat: 'Important', unread: true,
    body: ['Dear Dr. Priya,', 'The NAAC peer team will visit the campus on the 28th. Each department must have criterion-wise files ready for inspection by the 25th, along with a 10-minute presentation on department achievements.', 'Kindly share your department\'s readiness status and any support required by Friday noon.', 'Regards,', 'Dr. R. Venkatesh, Principal'],
    summary: ['NAAC peer team visits on the 28th.', 'Criterion-wise files due by the 25th, plus a 10-minute presentation.', 'Action: reply with readiness status by Friday noon.'] },
  { id: 2, from: 'Ananya Iyer', role: 'Student - CSE 3rd Year', subject: 'Request for extension: Machine Learning assignment', preview: 'Ma\'am, due to the inter-college hackathon, our team...', time: '7:45 AM', cat: 'Students', unread: true,
    body: ['Respected Ma\'am,', 'Our team represented the college at the inter-college hackathon on Monday and Tuesday. We request a three-day extension for the Machine Learning assignment 2. Participation certificates are attached.', 'Thank you,', 'Ananya Iyer, Roll No. 21CS047'],
    summary: ['Ananya asks for a 3-day extension on ML Assignment 2.', 'Reason: represented college at a hackathon; certificates attached.', 'Action: approve or decline.'] },
  { id: 3, from: 'Exam Cell', role: 'Administration', subject: 'Invigilation duty roster - End Semester Exams', preview: 'The duty roster for November exams is attached...', time: 'Yesterday', cat: 'Administration',
    body: ['Dear Faculty,', 'The invigilation duty roster for the End Semester Examinations is attached. You are assigned to Block C, Hall 204 on 12, 14 and 18 November (forenoon sessions).', 'Swap requests must reach the Exam Cell by the 5th.', 'Exam Cell'],
    summary: ['You are on invigilation duty: Block C, Hall 204.', 'Dates: 12, 14 and 18 Nov (forenoon).', 'Swap requests due to Exam Cell by the 5th.'] },
  { id: 4, from: 'Prof. S. Meenakshi', role: 'Dean, Academics', subject: 'Board of Studies meeting - Thursday 3:00 PM', preview: 'Agenda: syllabus revision for R2024 regulations...', time: 'Yesterday', cat: 'Meetings',
    body: ['Dear HODs,', 'The Board of Studies meeting is on Thursday at 3:00 PM in the Seminar Hall. Agenda: (1) R2024 syllabus revision, (2) new elective proposals, (3) industry-linked course credits.', 'Please bring your proposals in printed form.', 'Prof. S. Meenakshi'],
    summary: ['BoS meeting Thursday, 3:00 PM, Seminar Hall.', 'Agenda: R2024 syllabus, new electives, industry credits.', 'Action: bring printed proposals.'] },
  { id: 5, from: 'Karthik Raman', role: 'Student - CSE Final Year', subject: 'Project review slot and guide approval', preview: 'Our batch would like to schedule the second review...', time: 'Mon', cat: 'Students',
    body: ['Dear Ma\'am,', 'Our batch (Team Nimbus) would like to schedule the second project review next week. We have completed the backend and need your approval for the revised scope.', 'Thank you,', 'Karthik Raman'],
    summary: ['Team Nimbus requests a second project review next week.', 'Backend done; revised scope needs approval.'] },
  { id: 6, from: 'Accounts Office', role: 'Administration', subject: 'Lab consumables budget - utilisation certificate', preview: 'Kindly submit the utilisation certificate before month end...', time: 'Mon', cat: 'Administration',
    body: ['Dear HOD,', 'Please submit the utilisation certificate for the lab consumables budget of Rs. 85,000 before month end to release the next instalment.', 'Accounts Office'],
    summary: ['Utilisation certificate for Rs. 85,000 lab budget is due before month end.'] },
]
export const drafts: Record<string, string> = {
  Formal: 'Dear Sir/Madam,\n\nThank you for your message. I acknowledge the request and will review it in detail. I shall revert with my response by end of day tomorrow.\n\nWith regards,\nDr. Priya Nair\nHead, Department of Computer Science & Engineering',
  Friendly: 'Hi,\n\nThanks so much for writing in! I have seen your note and will go through it today. I will get back to you very soon.\n\nWarm regards,\nPriya',
  Brief: 'Received, thank you. Will respond by tomorrow.\n\n- Dr. Priya Nair',
}
export type Doc = { id: number; name: string; type: 'PDF' | 'DOCX'; size: string; pages: number; date: string }
export const docs: Doc[] = [
  { id: 1, name: 'NAAC SSR Criterion 2 - Teaching Learning.pdf', type: 'PDF', size: '4.2 MB', pages: 38, date: 'Today' },
  { id: 2, name: 'R2024 CSE Syllabus Draft.docx', type: 'DOCX', size: '1.1 MB', pages: 64, date: 'Yesterday' },
  { id: 3, name: 'Academic Calendar 2025-26.pdf', type: 'PDF', size: '860 KB', pages: 4, date: 'Mon' },
  { id: 4, name: 'Department Meeting Minutes - October.docx', type: 'DOCX', size: '210 KB', pages: 6, date: 'Mon' },
  { id: 5, name: 'Project Guidelines for Final Year.pdf', type: 'PDF', size: '1.8 MB', pages: 12, date: 'Last week' },
  { id: 6, name: 'Lab Equipment Requisition Form.docx', type: 'DOCX', size: '95 KB', pages: 2, date: 'Last week' },
]
export const docQA = [
  { q: 'What is the minimum attendance required?', a: 'Students must maintain at least 75% attendance in each course to be eligible for the End Semester Examination. Condonation up to 65% is possible with medical certificates.', refs: ['p. 7', 'p. 12'] },
]
export const chatHistory = [
  { id: 1, title: 'Circular: Mid-semester exam schedule', when: 'Today' },
  { id: 2, title: 'Leave approval reply to Mr. Arun', when: 'Today' },
  { id: 3, title: 'Summary of BoS meeting notes', when: 'Yesterday' },
  { id: 4, title: 'Feedback letter for project team', when: 'Mon' },
  { id: 5, title: 'Guest lecture invitation - Dr. Rao', when: 'Last week' },
]
export const cannedReplies: Record<string, string> = {
  'Draft a circular': 'CIRCULAR\n\nDepartment of Computer Science & Engineering\n\nSubject: Mid-semester examinations - schedule and instructions\n\nAll students of II, III and IV year are informed that mid-semester examinations will begin on Monday, 10 November. Students must carry their ID cards and hall tickets. Detailed timetables are available on the department notice board.\n\nDr. Priya Nair\nHead of Department',
  'Summarize meeting notes': 'Here is a summary of the notes:\n\n1. R2024 syllabus: electives approved in principle, final draft by 15 Nov.\n2. Industry-linked credits: two courses proposed with partner companies.\n3. Action items: Dr. Mehta to circulate the revised syllabus; HOD to submit lab requirements.',
  'Write a leave approval reply': 'Dear Mr. Arun,\n\nYour request for casual leave on 14 and 15 November is approved. Please ensure your classes are covered and hand over the invigilation duties to a colleague.\n\nRegards,\nDr. Priya Nair',
}
export type Profile = { name: string; designation: string; department: string; employeeId: string; email: string; phone: string; office: string; bio: string }
export const initialProfile: Profile = { name: 'Dr. Priya Nair', designation: 'Head of Department', department: 'Computer Science & Engineering', employeeId: 'FAC-1047', email: 'priya.nair@college.edu', phone: '+91 98765 43210', office: 'Block C, Room 312', bio: 'Teaches Machine Learning and Data Structures. Coordinates NAAC criterion 2 and final-year projects.' }
export const initials = (n: string) => n.replace(/^(Dr|Prof|Mr|Ms|Mrs)\.?\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')
export const greetName = (n: string) => { const w = n.trim().split(/\s+/); return /^(Dr|Prof|Mr|Ms|Mrs)\.?$/i.test(w[0]) && w[1] ? `${w[0]} ${w[1]}` : w[0] || 'there' }
