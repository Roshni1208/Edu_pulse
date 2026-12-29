import { useEffect, useState } from 'react'
import { Button, Card, Icon, IconTile, Spinner, ACCENT, cn } from '../ui'
import { chatHistory, cannedReplies } from '../data'

type Msg = { role: 'user' | 'ai'; text: string }
const prompts = ['Draft a circular', 'Summarize meeting notes', 'Write a leave approval reply']
const reply = (q: string) => cannedReplies[q] ?? 'Happy to help. Here is a first draft based on your request. Share a few more details (audience, date, tone) and I will refine it for you.'

export default function Chat({ seed, clearSeed }: { seed: string; clearSeed: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState<number | null>(null)
  const [active, setActive] = useState(0)
  const send = (q: string) => {
    if (!q.trim() || busy) return
    setMsgs((m) => [...m, { role: 'user', text: q }]); setText(''); setBusy(true)
    setTimeout(() => { setMsgs((m) => [...m, { role: 'ai', text: reply(q) }]); setBusy(false) }, 1000)
  }
  useEffect(() => { if (seed) { send(seed); clearSeed() } }, [])
  const regen = (i: number) => { const q = msgs[i - 1]?.text; setMsgs((m) => m.slice(0, i)); setBusy(true); setTimeout(() => { setMsgs((m) => [...m, { role: 'ai', text: reply(q) + '\n\n(Regenerated with a slightly different phrasing.)' }]); setBusy(false) }, 900) }
  return (
    <div className="max-w-[1280px] mx-auto h-full grid grid-cols-[270px_1fr] gap-4" style={{ minHeight: 'calc(100vh - 140px)' }}>
      <Card className="p-3 flex flex-col">
        <Button icon="plus" className="mb-3" onClick={() => { setMsgs([]); setActive(0) }}>New chat</Button>
        <p className="text-xs font-bold uppercase tracking-wide text-[#5b5680] px-2 mb-1">History</p>
        {chatHistory.map((h) => (
          <button key={h.id} onClick={() => setActive(h.id)} className={cn('text-left px-3 py-2.5 rounded-lg transition', active === h.id ? 'bg-[#EADFFF]' : 'hover:bg-[#F6F3FD]')}>
            <span className="block text-sm font-semibold truncate">{h.title}</span><span className="text-xs text-[#5b5680]">{h.when}</span>
          </button>
        ))}
      </Card>
      <Card accent={ACCENT.chat} className="flex flex-col">
        <div className="flex-1 overflow-y-auto scroll-thin p-6 space-y-4" style={{ maxHeight: 'calc(100vh - 290px)' }}>
          {msgs.length === 0 && (
            <div className="grid place-items-center text-center py-10">
              <IconTile n="spark" color={ACCENT.chat} s={56} />
              <h2 className="text-2xl font-bold mt-4">How can I help today, Dr. Priya?</h2>
              <p className="text-[#4d4875] mt-1">Try a suggested prompt or type your own request.</p>
              <div className="flex flex-wrap justify-center gap-2 mt-5">{prompts.map((p) => <button key={p} onClick={() => send(p)} className="h-10 px-4 rounded-full border border-[#CFC8E8] bg-white text-sm font-semibold hover:bg-[#EADFFF] hover:border-[#7B2FF7] active:scale-95 transition">{p}</button>)}</div>
            </div>
          )}
          {msgs.map((m, i) => m.role === 'user' ? (
            <div key={i} className="flex justify-end"><p className="max-w-[70%] rounded-2xl rounded-br-md bg-[#7B2FF7] text-white px-4 py-2.5 text-sm">{m.text}</p></div>
          ) : (
            <div key={i} className="flex gap-3 pop"><IconTile n="spark" color={ACCENT.chat} s={34} />
              <div className="max-w-[75%]"><div className="rounded-2xl rounded-tl-md bg-[#F3F1FA] px-4 py-3 text-sm whitespace-pre-wrap leading-relaxed">{m.text}</div>
                <div className="flex gap-1 mt-1.5">
                  <Button variant="ghost" icon="copy" className="h-8 px-2.5 text-xs" onClick={() => { navigator.clipboard?.writeText(m.text); setCopied(i); setTimeout(() => setCopied(null), 1500) }}>{copied === i ? 'Copied' : 'Copy'}</Button>
                  <Button variant="ghost" icon="refresh" className="h-8 px-2.5 text-xs" disabled={busy} onClick={() => regen(i)}>Regenerate</Button>
                </div></div></div>
          ))}
          {busy && <div className="flex items-center gap-2 text-sm text-[#4d4875]"><Spinner />Sarvy is writing...</div>}
        </div>
        <div className="p-4 border-t border-[#ECE8F7]">
          {msgs.length > 0 && <div className="flex gap-2 mb-3">{prompts.map((p) => <button key={p} onClick={() => send(p)} className="h-8 px-3 rounded-full border border-[#CFC8E8] text-xs font-semibold hover:bg-[#EADFFF]">{p}</button>)}</div>}
          <form onSubmit={(e) => { e.preventDefault(); send(text) }} className="flex gap-2">
            <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Message" placeholder="Message Sarvy..." className="flex-1 h-11 rounded-[10px] border border-[#CFC8E8] px-4 text-sm outline-none focus:border-[#7B2FF7] placeholder:text-[#6f6a93]" />
            <Button className="h-11" loading={busy}>Send<Icon n="send" s={16} /></Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
