import { useEffect, useState } from 'react'
import { Button, Card, Empty, Field, Icon, Tag, inputCls, ACCENT, cn, ErrorNote } from '../ui'
import { Task, today } from '../data'

export default function Tasks({ tasks, setTasks }: { tasks: Task[]; setTasks: (f: (t: Task[]) => Task[]) => void }) {
  const [tab, setTab] = useState<'Pending' | 'Completed'>('Pending')
  const [view, setView] = useState<'list' | 'cal'>('list')
  const [title, setTitle] = useState(''); const [due, setDue] = useState(today)
  const [pri, setPri] = useState<Task['priority']>('Medium'); const [rem, setRem] = useState('30 min before')
  const [err, setErr] = useState(''); const [adding, setAdding] = useState(false)
  const [popup, setPopup] = useState<Task | null>(null)
  useEffect(() => { const id = setTimeout(() => setPopup(tasks.find((t) => !t.done && t.due === today) ?? null), 2500); return () => clearTimeout(id) }, [])
  const add = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return setErr('Please enter a task title.')
    setErr(''); setAdding(true)
    setTimeout(() => {
      const t: Task = { id: Date.now(), title: title.trim(), due, priority: pri, reminder: rem, done: false }
      setTasks((x) => [t, ...x]); setTitle(''); setAdding(false)
      if (rem !== 'None') setPopup(t)
    }, 600)
  }
  const list = tasks.filter((t) => (tab === 'Pending' ? !t.done : t.done))
  const toggle = (id: number) => setTasks((x) => x.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  const pTone = { High: 'red', Medium: 'amber', Low: 'green' } as const
  const now = new Date(); const y = now.getFullYear(), m = now.getMonth()
  const first = new Date(y, m, 1).getDay(); const days = new Date(y, m + 1, 0).getDate()
  return (
    <div className="max-w-[1180px] mx-auto space-y-5 relative">
      <div><h1 className="text-3xl font-extrabold text-white">Task Manager</h1><p className="text-white mt-1">Plan deadlines, priorities and reminders in one place.</p></div>
      <Card accent={ACCENT.tasks} className="p-5">
        <form onSubmit={add} className="grid grid-cols-[1fr_150px_130px_160px_auto] gap-3 items-end">
          <Field label="New task"><input className={cn(inputCls, err && '!border-[#B3123A]')} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Finalise lab manual for Data Structures" /></Field>
          <Field label="Deadline"><input type="date" className={inputCls} value={due} onChange={(e) => setDue(e.target.value)} /></Field>
          <Field label="Priority"><select className={inputCls} value={pri} onChange={(e) => setPri(e.target.value as Task['priority'])}><option>High</option><option>Medium</option><option>Low</option></select></Field>
          <Field label="Reminder"><select className={inputCls} value={rem} onChange={(e) => setRem(e.target.value)}><option>10 min before</option><option>30 min before</option><option>1 hour before</option><option>1 day before</option><option>None</option></select></Field>
          <Button type="submit" icon="plus" loading={adding} className="h-11">Add task</Button>
        </form>
        {err && <div className="mt-3"><ErrorNote>{err}</ErrorNote></div>}
      </Card>
      <div className="flex items-center justify-between">
        <div role="tablist" className="glass rounded-xl p-1 flex text-white">
          {(['Pending', 'Completed'] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cn('px-5 h-9 rounded-lg text-sm font-semibold transition', tab === t ? 'bg-white text-[#2a1060]' : 'hover:bg-white/15')}>{t} ({tasks.filter((x) => (t === 'Pending') !== x.done).length})</button>
          ))}
        </div>
        <div className="glass rounded-xl p-1 flex text-white">
          {([['list', 'list', 'List'], ['cal', 'cal', 'Calendar']] as const).map(([v, i, l]) => (
            <button key={v} onClick={() => setView(v)} aria-pressed={view === v} className={cn('px-4 h-9 rounded-lg text-sm font-semibold flex items-center gap-2 transition', view === v ? 'bg-white text-[#2a1060]' : 'hover:bg-white/15')}><Icon n={i} s={16} />{l}</button>
          ))}
        </div>
      </div>
      {view === 'list' ? (
        <Card className="p-2">
          {list.length === 0 && <Empty icon="check" title={tab === 'Pending' ? 'All caught up!' : 'No completed tasks yet'} hint="Add a task above to get started." />}
          {list.sort((a, b) => a.due.localeCompare(b.due)).map((t) => (
            <label key={t.id} className="flex items-center gap-4 p-3.5 rounded-xl hover:bg-[#F6F3FD] cursor-pointer">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} className="w-5 h-5 accent-[#E6006F]" />
              <span className="flex-1"><span className={cn('block font-semibold', t.done && 'line-through text-[#6f6a93]')}>{t.title}</span>
                <span className="text-xs text-[#5b5680] flex items-center gap-1 mt-0.5"><Icon n="clock" s={13} />Reminder: {t.reminder}</span></span>
              {!t.done && t.due < today && <Tag tone="red">Overdue</Tag>}
              <Tag tone={pTone[t.priority]}>{t.priority}</Tag>
              <span className="text-sm font-medium w-16 text-right">{new Date(t.due).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
            </label>
          ))}
        </Card>
      ) : (
        <Card className="p-5">
          <h2 className="font-bold text-lg mb-3">{now.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</h2>
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-[#5b5680] mb-1.5">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}</div>
          <div className="grid grid-cols-7 gap-1.5">
            {[...Array(first)].map((_, i) => <div key={'e' + i} />)}
            {[...Array(days)].map((_, i) => {
              const ds = new Date(y, m, i + 1, 12).toISOString().slice(0, 10)
              const ts = tasks.filter((t) => t.due === ds && (tab === 'Pending' ? !t.done : t.done))
              return (
                <div key={i} className={cn('min-h-[74px] rounded-xl p-1.5 border text-left', ds === today ? 'border-[#E6006F] bg-[#FFF0F7]' : 'border-[#ECE8F7] bg-white')}>
                  <span className="text-xs font-bold">{i + 1}</span>
                  {ts.slice(0, 2).map((t) => <div key={t.id} className="mt-1 truncate rounded px-1 text-[10px] font-semibold bg-[#FFB800] text-[#1E1B3A]">{t.title}</div>)}
                  {ts.length > 2 && <span className="text-[10px] text-[#5b5680]">+{ts.length - 2} more</span>}
                </div>
              )
            })}
          </div>
        </Card>
      )}
      {popup && (
        <div className="fixed bottom-6 right-6 z-50 w-80 card p-4 pop" role="alertdialog" style={{ borderTop: `4px solid ${ACCENT.tasks}` }}>
          <div className="flex gap-3"><span className="grid place-items-center w-10 h-10 rounded-xl bg-[#FFB800] text-[#1E1B3A] shrink-0"><Icon n="bell" /></span>
            <div className="flex-1"><p className="text-xs font-bold text-[#6B4A00] uppercase tracking-wide">Reminder - {popup.reminder}</p><p className="font-semibold mt-0.5">{popup.title}</p></div>
            <button onClick={() => setPopup(null)} aria-label="Dismiss" className="self-start p-1 rounded-lg hover:bg-[#EFEAFB]"><Icon n="x" s={16} /></button></div>
          <div className="flex gap-2 mt-3"><Button className="flex-1 h-9" onClick={() => { toggle(popup.id); setPopup(null) }}>Mark done</Button><Button variant="secondary" className="flex-1 h-9" onClick={() => setPopup(null)}>Snooze 10 min</Button></div>
        </div>
      )}
    </div>
  )
}
