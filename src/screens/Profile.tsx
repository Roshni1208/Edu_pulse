import { useState } from 'react'
import { Button, Card, ErrorNote, Field, Icon, inputCls, Tag } from '../ui'
import { Profile as P, initials } from '../data'

const fields: { k: keyof P; l: string; type?: string; wide?: boolean }[] = [
  { k: 'name', l: 'Full name' }, { k: 'designation', l: 'Designation' },
  { k: 'department', l: 'Department' }, { k: 'employeeId', l: 'Employee ID' },
  { k: 'email', l: 'Email address', type: 'email' }, { k: 'phone', l: 'Phone number', type: 'tel' },
  { k: 'office', l: 'Office location' },
]
export default function Profile({ profile, setProfile, onLogout }: { profile: P; setProfile: (p: P) => void; onLogout: () => void }) {
  const [edit, setEdit] = useState(false)
  const [draft, setDraft] = useState(profile)
  const [errs, setErrs] = useState<Partial<Record<keyof P, string>>>({})
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const save = (e: React.FormEvent) => {
    e.preventDefault()
    const x: typeof errs = {}
    if (!draft.name.trim()) x.name = 'Name is required.'
    if (!/^\S+@\S+\.\S+$/.test(draft.email)) x.email = 'Enter a valid email address.'
    if (draft.phone.replace(/\D/g, '').length < 10) x.phone = 'Enter a phone number with at least 10 digits.'
    setErrs(x); if (Object.keys(x).length) return
    setBusy(true); setTimeout(() => { setProfile(draft); setBusy(false); setEdit(false); setSaved(true); setTimeout(() => setSaved(false), 3000) }, 700)
  }
  return (
    <div className="max-w-[1000px] mx-auto space-y-5">
      <div className="flex items-end justify-between">
        <div><h1 className="text-3xl font-extrabold text-white">My profile</h1><p className="text-white mt-1">Your details appear in the sidebar, greetings and drafted letters.</p></div>
        <Button variant="glass" icon="user" onClick={onLogout}>Sign out</Button>
      </div>
      {saved && <div className="rounded-[10px] bg-[#D6F5EF] text-[#05645B] px-4 py-3 text-sm font-semibold pop">Profile updated.</div>}
      <div className="grid grid-cols-[300px_1fr] gap-5 items-start">
        <Card accent="#FFB800" className="p-6 text-center">
          <span className="mx-auto grid place-items-center w-24 h-24 rounded-full bg-gradient-to-br from-[#FFB800] to-[#FF8028] text-[#1E1B3A] text-3xl font-extrabold shadow-lg" style={{ fontFamily: 'var(--font-head)' }}>{initials(profile.name)}</span>
          <h2 className="text-xl font-bold mt-4">{profile.name}</h2>
          <p className="text-sm text-[#4d4875]">{profile.designation}</p>
          <div className="mt-3"><Tag tone="violet">{profile.employeeId}</Tag></div>
          <p className="text-sm text-[#3d3866] mt-4 leading-relaxed">{profile.bio}</p>
        </Card>
        <Card accent="#7B2FF7" className="p-6">
          {!edit ? (
            <>
              <div className="flex justify-between items-center mb-4"><h2 className="font-bold text-lg">Personal details</h2><Button icon="user" onClick={() => { setDraft(profile); setErrs({}); setEdit(true) }}>Edit profile</Button></div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                {fields.map((f) => <div key={f.k}><dt className="text-xs font-bold uppercase tracking-wide text-[#5b5680]">{f.l}</dt><dd className="font-medium mt-0.5">{profile[f.k]}</dd></div>)}
              </dl>
            </>
          ) : (
            <form onSubmit={save} className="space-y-4">
              <h2 className="font-bold text-lg">Edit profile</h2>
              <div className="grid grid-cols-2 gap-4">
                {fields.map((f) => (
                  <div key={f.k}>
                    <Field label={f.l}><input type={f.type} className={inputCls + (errs[f.k] ? ' !border-[#B3123A]' : '')} value={draft[f.k]} onChange={(e) => setDraft({ ...draft, [f.k]: e.target.value })} aria-invalid={!!errs[f.k]} /></Field>
                    {errs[f.k] && <p className="text-xs font-semibold text-[#B3123A] mt-1">{errs[f.k]}</p>}
                  </div>
                ))}
              </div>
              <Field label="Short bio"><textarea rows={3} className={inputCls + ' h-auto py-2.5 resize-none'} value={draft.bio} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} /></Field>
              {Object.keys(errs).length > 0 && <ErrorNote>Please fix the highlighted fields.</ErrorNote>}
              <div className="flex gap-2 justify-end"><Button type="button" variant="secondary" onClick={() => setEdit(false)}>Cancel</Button><Button type="submit" loading={busy}>Save changes</Button></div>
            </form>
          )}
        </Card>
      </div>
      <p className="text-xs text-white flex items-center gap-1.5"><Icon n="shield" s={14} />Profile details are stored only on this device.</p>
    </div>
  )
}
