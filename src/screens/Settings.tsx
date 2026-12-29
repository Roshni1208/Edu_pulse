import { useState } from 'react'
import { Button, Card, ErrorNote, Field, Icon, IconTile, inputCls } from '../ui'

const items = [['Emails & drafts', 182, '#FF6B6B'], ['Documents & indexes', 640, '#0FB5A6'], ['Tasks & reminders', 12, '#FFB800'], ['Chat history', 46, '#7B2FF7']] as const
export default function Settings() {
  const [cur, setCur] = useState(''); const [nw, setNw] = useState(''); const [cf, setCf] = useState('')
  const [err, setErr] = useState(''); const [ok, setOk] = useState(false); const [busy, setBusy] = useState(false)
  const [confirm, setConfirm] = useState(false); const [cleared, setCleared] = useState(false); const [clearing, setClearing] = useState(false)
  const total = cleared ? 0 : items.reduce((a, b) => a + b[1], 0)
  const save = (e: React.FormEvent) => {
    e.preventDefault(); setOk(false)
    if (!cur) return setErr('Enter your current password.')
    if (nw.length < 8) return setErr('New password must be at least 8 characters.')
    if (nw !== cf) return setErr('New password and confirmation do not match.')
    setErr(''); setBusy(true); setTimeout(() => { setBusy(false); setOk(true); setCur(''); setNw(''); setCf('') }, 800)
  }
  return (
    <div className="max-w-[1000px] mx-auto space-y-5">
      <div><h1 className="text-3xl font-extrabold text-white">Privacy & Settings</h1><p className="text-white mt-1">Everything Sarvy learns stays on this device.</p></div>
      <div className="grid grid-cols-2 gap-5 items-start">
        <Card accent="#E6006F" className="p-6">
          <div className="flex items-center gap-3 mb-4"><IconTile n="lock" color="#E6006F" /><h2 className="font-bold text-lg">Change password</h2></div>
          <form onSubmit={save} className="space-y-3.5">
            <Field label="Current password"><input type="password" className={inputCls} value={cur} onChange={(e) => setCur(e.target.value)} /></Field>
            <Field label="New password"><input type="password" className={inputCls} value={nw} onChange={(e) => setNw(e.target.value)} /></Field>
            <Field label="Confirm new password"><input type="password" className={inputCls} value={cf} onChange={(e) => setCf(e.target.value)} /></Field>
            {err && <ErrorNote>{err}</ErrorNote>}
            {ok && <div className="rounded-[10px] bg-[#D6F5EF] text-[#05645B] px-3 py-2.5 text-sm font-medium">Password updated successfully.</div>}
            <Button type="submit" loading={busy}>Update password</Button>
          </form>
        </Card>
        <Card accent="#7B2FF7" className="p-6">
          <div className="flex items-center gap-3 mb-4"><IconTile n="disk" color="#7B2FF7" /><div><h2 className="font-bold text-lg">Local storage usage</h2><p className="text-sm text-[#4d4875]">{total} MB of 2 GB used</p></div></div>
          <div className="h-3 rounded-full bg-[#EFEAFB] flex overflow-hidden mb-4">{items.map(([l, v, c]) => <div key={l} style={{ width: `${((cleared ? 0 : v) / 2048) * 100 * 4}%`, background: c }} />)}</div>
          {items.map(([l, v, c]) => <div key={l} className="flex items-center gap-3 py-2 text-sm border-b border-[#ECE8F7] last:border-0"><span className="w-3 h-3 rounded-full" style={{ background: c }} /><span className="flex-1">{l}</span><span className="font-semibold">{cleared ? 0 : v} MB</span></div>)}
          <div className="mt-5 rounded-xl bg-[#FFF1F4] p-4">
            <p className="font-bold text-[#8A0A2C]">Clear stored data</p>
            <p className="text-sm text-[#5a2a38] mt-1">Removes emails, documents, tasks and chat history saved on this device.</p>
            <Button variant="danger" icon="trash" className="mt-3" disabled={cleared} onClick={() => setConfirm(true)}>{cleared ? 'Nothing to clear' : 'Clear stored data'}</Button>
          </div>
        </Card>
      </div>
      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#14002e]/60 backdrop-blur-sm" role="dialog" aria-modal>
          <div className="card w-[420px] p-6 pop">
            <span className="grid place-items-center w-12 h-12 rounded-full bg-[#FFE3E8] text-[#B3123A]"><Icon n="alert" s={24} /></span>
            <h3 className="text-xl font-bold mt-4">Clear all stored data?</h3>
            <p className="text-sm text-[#4d4875] mt-2">This permanently deletes {total} MB of local emails, documents, tasks and chats. This cannot be undone.</p>
            <div className="flex justify-end gap-2 mt-6"><Button variant="secondary" onClick={() => setConfirm(false)}>Cancel</Button>
              <Button variant="danger" loading={clearing} onClick={() => { setClearing(true); setTimeout(() => { setClearing(false); setCleared(true); setConfirm(false) }, 900) }}>Yes, clear data</Button></div>
          </div>
        </div>
      )}
    </div>
  )
}
