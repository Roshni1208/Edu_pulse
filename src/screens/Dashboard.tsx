import { useState } from 'react'
import { Card, IconTile, Tag, Icon, ACCENT, Empty } from '../ui'
import { Task, today, emails, docs, greetName } from '../data'
import type { Page } from '../Shell'

export default function Dashboard({ name, tasks, toggle, go, ask }: { name: string; tasks: Task[]; toggle: (id: number) => void; go: (p: Page) => void; ask: (q: string) => void }) {
  const [q, setQ] = useState('')
  const todays = tasks.filter((t) => t.due === today)
  const pending = tasks.filter((t) => !t.done && t.due !== today)
  const date = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const tiles = [
    { l: 'Email Assistant', d: '2 unread', i: 'mail', c: ACCENT.email, p: 'email' },
    { l: 'Documents', d: '6 files', i: 'doc', c: ACCENT.docs, p: 'docs' },
    { l: 'Task Manager', d: `${tasks.filter((t) => !t.done).length} open`, i: 'check', c: ACCENT.tasks, p: 'tasks' },
    { l: 'AI Chat', d: 'Ask anything', i: 'chat', c: ACCENT.chat, p: 'chat' },
  ] as const
  return (
    <div className="max-w-[1180px] mx-auto space-y-6">
      <section className="glass rounded-2xl p-7 text-white border border-white/15 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">{date}</p>
          <h1 className="text-4xl font-extrabold mt-1">Good morning, {greetName(name)}</h1>
          <p className="mt-2 text-white/95">You have {todays.filter((t) => !t.done).length} tasks due today, 2 important emails and a Board of Studies meeting on Thursday.</p>
        </div>
        <div className="grid place-items-center w-20 h-20 rounded-full bg-gradient-to-br from-[#FFB800] to-[#FF8028] text-[#1E1B3A] shadow-xl"><Icon n="spark" s={36} /></div>
      </section>

      <div className="grid grid-cols-4 gap-4">
        {tiles.map((t) => (
          <button key={t.l} onClick={() => go(t.p)} className="card text-left p-4 flex items-center gap-3 hover:-translate-y-1 hover:shadow-2xl active:translate-y-0 transition" style={{ borderTop: `4px solid ${t.c}` }}>
            <IconTile n={t.i} color={t.c} s={46} />
            <span><span className="block font-bold" style={{ fontFamily: 'var(--font-head)' }}>{t.l}</span><span className="text-sm text-[#4d4875]">{t.d}</span></span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Card accent={ACCENT.tasks} className="p-5">
          <h2 className="font-bold text-lg mb-3">Today's tasks</h2>
          {todays.length ? todays.map((t) => (
            <label key={t.id} className="flex items-center gap-3 py-2.5 border-b border-[#ECE8F7] last:border-0 cursor-pointer">
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} className="w-5 h-5 accent-[#E6006F]" />
              <span className={t.done ? 'line-through text-[#6f6a93]' : 'font-medium'}>{t.title}</span>
              {t.priority === 'High' && !t.done && <span className="ml-auto"><Tag tone="red">High</Tag></span>}
            </label>
          )) : <Empty icon="check" title="Nothing due today" />}
        </Card>
        <Card accent={ACCENT.tasks} className="p-5">
          <div className="flex justify-between items-center mb-3"><h2 className="font-bold text-lg">Pending tasks</h2><button onClick={() => go('tasks')} className="text-sm font-semibold text-[#B0004F] hover:underline">View all</button></div>
          {pending.slice(0, 4).map((t) => {
            const over = t.due < today
            return (
              <div key={t.id} className="flex items-center gap-3 py-2.5 border-b border-[#ECE8F7] last:border-0">
                <span className="font-medium flex-1">{t.title}</span>
                {over ? <Tag tone="red">Overdue</Tag> : <Tag>{new Date(t.due).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</Tag>}
              </div>
            )
          })}
        </Card>
        <Card accent={ACCENT.email} className="p-5">
          <div className="flex justify-between items-center mb-3"><h2 className="font-bold text-lg">Important emails</h2><button onClick={() => go('email')} className="text-sm font-semibold text-[#B0004F] hover:underline">Open inbox</button></div>
          {emails.slice(0, 3).map((e) => (
            <button key={e.id} onClick={() => go('email')} className="w-full text-left py-2.5 px-2 -mx-2 rounded-lg hover:bg-[#F6F3FD] flex gap-3 items-start">
              <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${e.unread ? 'bg-[#FF6B6B]' : 'bg-transparent'}`} />
              <span className="min-w-0"><span className="block font-semibold text-sm truncate">{e.from} <span className="font-normal text-[#5b5680]">- {e.time}</span></span><span className="block text-sm text-[#3d3866] truncate">{e.subject}</span></span>
            </button>
          ))}
        </Card>
        <Card accent={ACCENT.docs} className="p-5">
          <div className="flex justify-between items-center mb-3"><h2 className="font-bold text-lg">Recent documents</h2><button onClick={() => go('docs')} className="text-sm font-semibold text-[#B0004F] hover:underline">All files</button></div>
          {docs.slice(0, 3).map((d) => (
            <button key={d.id} onClick={() => go('docs')} className="w-full text-left py-2.5 px-2 -mx-2 rounded-lg hover:bg-[#F6F3FD] flex gap-3 items-center">
              <IconTile n="doc" color={ACCENT.docs} s={34} />
              <span className="min-w-0 flex-1"><span className="block font-semibold text-sm truncate">{d.name}</span><span className="text-xs text-[#5b5680]">{d.pages} pages - {d.date}</span></span>
              <Tag tone={d.type === 'PDF' ? 'red' : 'violet'}>{d.type}</Tag>
            </button>
          ))}
        </Card>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); if (q.trim()) ask(q) }} className="card p-2.5 flex items-center gap-3" style={{ borderTop: `4px solid ${ACCENT.chat}` }}>
        <IconTile n="spark" color={ACCENT.chat} s={40} />
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Ask Sarvy" placeholder="Ask Sarvy: 'Draft a reply to the NAAC email' or 'What is due this week?'" className="flex-1 h-11 bg-transparent outline-none placeholder:text-[#6f6a93]" />
        <button className="h-11 px-5 rounded-[10px] bg-[#E6006F] hover:bg-[#C70061] active:bg-[#A8004F] text-white font-semibold flex items-center gap-2 transition">Ask Sarvy <Icon n="send" s={16} /></button>
      </form>
    </div>
  )
}
