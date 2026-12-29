import { useState } from 'react'
import { Button, Card, Empty, Icon, Tag, ACCENT, cn, ErrorNote } from '../ui'
import { emails, drafts } from '../data'

const cats = ['All', 'Important', 'Students', 'Administration', 'Meetings'] as const
export default function Email() {
  const [cat, setCat] = useState<(typeof cats)[number]>('All')
  const [sel, setSel] = useState(1)
  const [sum, setSum] = useState<Record<number, 'loading' | 'done'>>({})
  const [tone, setTone] = useState<keyof typeof drafts>('Formal')
  const [draft, setDraft] = useState<string | null>(null)
  const [dl, setDl] = useState(false)
  const [folder, setFolder] = useState('Inbox')
  const list = folder !== 'Inbox' ? [] : emails.filter((e) => cat === 'All' || e.cat === cat)
  const e = emails.find((x) => x.id === sel)!
  const summarize = () => { setSum({ ...sum, [e.id]: 'loading' }); setTimeout(() => setSum((s) => ({ ...s, [e.id]: 'done' })), 1100) }
  const gen = (t = tone) => { setDl(true); setDraft(null); setTimeout(() => { setDl(false); setDraft(drafts[t]) }, 900) }
  return (
    <div className="max-w-[1280px] mx-auto">
      <h1 className="text-3xl font-extrabold text-white mb-4">Email Assistant</h1>
      <div className="grid grid-cols-[200px_320px_1fr] gap-4 items-start">
        <Card accent={ACCENT.email} className="p-3">
          {['Inbox', 'Sent', 'Drafts'].map((f) => (
            <button key={f} onClick={() => setFolder(f)} className={cn('w-full text-left px-3 h-10 rounded-lg text-sm font-semibold transition', folder === f ? 'bg-[#FFE7E7] text-[#8A1F1F]' : 'hover:bg-[#F6F3FD]')}>{f}</button>
          ))}
          <p className="text-xs font-bold uppercase tracking-wide text-[#5b5680] px-3 mt-4 mb-1">Categories</p>
          {cats.map((c) => (
            <button key={c} onClick={() => { setCat(c); setFolder('Inbox') }} className={cn('w-full flex justify-between items-center px-3 h-10 rounded-lg text-sm font-medium transition', cat === c && folder === 'Inbox' ? 'bg-[#EFEAFB] text-[#3b1a8f]' : 'hover:bg-[#F6F3FD]')}>
              {c}<span className="text-xs text-[#5b5680]">{emails.filter((x) => c === 'All' || x.cat === c).length}</span>
            </button>
          ))}
        </Card>
        <Card className="p-2 max-h-[calc(100vh-190px)] overflow-y-auto scroll-thin">
          {list.length === 0 && <Empty icon="mail" title={`No messages in ${folder === 'Inbox' ? cat : folder}`} hint="New mail will appear here." />}
          {list.map((m) => (
            <button key={m.id} onClick={() => setSel(m.id)} className={cn('w-full text-left p-3 rounded-xl transition border-l-4', sel === m.id ? 'bg-[#FFF1F1] border-[#FF6B6B]' : 'border-transparent hover:bg-[#F6F3FD]')}>
              <div className="flex justify-between text-sm"><span className={m.unread ? 'font-bold' : 'font-medium'}>{m.from}</span><span className="text-xs text-[#5b5680]">{m.time}</span></div>
              <p className="text-sm font-semibold truncate mt-0.5">{m.subject}</p>
              <p className="text-xs text-[#5b5680] truncate">{m.preview}</p>
              <div className="mt-1.5"><Tag tone={m.cat === 'Important' ? 'red' : 'neutral'}>{m.cat}</Tag></div>
            </button>
          ))}
        </Card>
        <Card accent={ACCENT.email} className="p-6 max-h-[calc(100vh-190px)] overflow-y-auto scroll-thin">
          <div className="flex items-start justify-between gap-4">
            <div><h2 className="text-xl font-bold">{e.subject}</h2><p className="text-sm text-[#4d4875] mt-1">{e.from} - {e.role} - {e.time}</p></div>
            <Button variant="secondary" icon="spark" loading={sum[e.id] === 'loading'} onClick={summarize}>Summarize</Button>
          </div>
          {sum[e.id] === 'done' && (
            <div className="mt-4 rounded-xl bg-[#F1EAFF] border border-[#D9C8FF] p-4 pop">
              <p className="font-bold text-sm text-[#4A15B0] flex items-center gap-2"><Icon n="spark" s={16} />Sarvy summary</p>
              <ul className="mt-2 space-y-1 text-sm list-disc pl-5">{e.summary.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          )}
          <div className="mt-5 space-y-3 text-[15px] leading-relaxed text-[#2c2750]">{e.body.map((p, i) => <p key={i}>{p}</p>)}</div>
          <hr className="my-5 border-[#ECE8F7]" />
          <p className="font-bold mb-2">Reply with Sarvy</p>
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(drafts) as (keyof typeof drafts)[]).map((t) => (
              <button key={t} onClick={() => setTone(t)} aria-pressed={tone === t} className={cn('h-9 px-4 rounded-full text-sm font-semibold border transition', tone === t ? 'bg-[#2a1060] text-white border-[#2a1060]' : 'bg-white border-[#CFC8E8] hover:bg-[#F3EFFC]')}>{t}</button>
            ))}
            <Button icon="spark" className="ml-auto" loading={dl} onClick={() => gen()}>Generate draft</Button>
          </div>
          {draft && (
            <div className="mt-4 rounded-xl border border-[#CFC8E8] p-4 pop">
              <pre className="whitespace-pre-wrap text-sm font-[inherit] text-[#2c2750]">{draft}</pre>
              <div className="flex gap-2 mt-3"><Button className="h-9">Use draft</Button><Button variant="secondary" icon="refresh" className="h-9" onClick={() => gen()}>Regenerate</Button></div>
            </div>
          )}
          {!draft && !dl && <div className="mt-4"><ErrorNote>Drafts are generated locally and never sent automatically.</ErrorNote></div>}
        </Card>
      </div>
    </div>
  )
}
