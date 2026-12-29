import { useRef, useState } from 'react'
import { Button, Card, Empty, ErrorNote, Icon, IconTile, Tag, ACCENT, cn, Spinner } from '../ui'
import { docs as seed, Doc, docQA } from '../data'

export default function Docs() {
  const [list, setList] = useState<Doc[]>(seed)
  const [sel, setSel] = useState<Doc>(seed[1])
  const [q, setQ] = useState('')
  const [drag, setDrag] = useState(false)
  const [err, setErr] = useState('')
  const [up, setUp] = useState(false)
  const [sum, setSum] = useState<'idle' | 'loading' | 'done'>('idle')
  const [ask, setAsk] = useState('')
  const [chat, setChat] = useState<{ q: string; a: string; refs: string[] }[]>(docQA)
  const [thinking, setThinking] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const take = (files: FileList | null) => {
    if (!files?.length) return
    const f = files[0]; const ext = f.name.split('.').pop()?.toLowerCase()
    if (ext !== 'pdf' && ext !== 'docx') return setErr(`"${f.name}" is not supported. Please upload a PDF or DOCX file.`)
    setErr(''); setUp(true)
    setTimeout(() => { const d: Doc = { id: Date.now(), name: f.name, type: ext === 'pdf' ? 'PDF' : 'DOCX', size: `${Math.max(1, Math.round(f.size / 1024))} KB`, pages: 8, date: 'Just now' }; setList((l) => [d, ...l]); setSel(d); setUp(false) }, 900)
  }
  const shown = list.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()))
  const send = (e: React.FormEvent) => {
    e.preventDefault(); if (!ask.trim()) return
    const qq = ask; setAsk(''); setThinking(true)
    setTimeout(() => { setChat((c) => [...c, { q: qq, a: 'Based on this document, the relevant clause states that coordinators must submit consolidated reports to the HOD within 7 working days of each activity.', refs: ['p. 3', 'p. 9'] }]); setThinking(false) }, 1000)
  }
  return (
    <div className="max-w-[1280px] mx-auto space-y-4">
      <h1 className="text-3xl font-extrabold text-white">Document Assistant</h1>
      <div className="grid grid-cols-[1fr_440px] gap-5 items-start">
        <div className="space-y-4">
          <div onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); take(e.dataTransfer.files) }}
            onClick={() => input.current?.click()} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && input.current?.click()}
            className={cn('card border-2 border-dashed p-6 flex items-center gap-5 cursor-pointer transition', drag ? '!border-[#0FB5A6] !bg-[#E6FBF8] scale-[1.01]' : 'border-[#9fdcd5] hover:bg-white')} style={{ borderTop: `4px solid ${ACCENT.docs}` }}>
            <IconTile n={up ? 'clock' : 'upload'} color={ACCENT.docs} s={52} />
            <div className="flex-1"><p className="font-bold">{up ? 'Uploading and indexing...' : drag ? 'Drop to upload' : 'Drag and drop a PDF or DOCX here'}</p><p className="text-sm text-[#4d4875]">or click to browse. Files stay on this device.</p></div>
            {up ? <Spinner s={24} /> : <Button variant="secondary">Browse files</Button>}
            <input ref={input} type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => take(e.target.files)} />
          </div>
          {err && <ErrorNote>{err}</ErrorNote>}
          <div className="relative"><Icon n="search" s={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5b5680]" />
            <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search documents" placeholder="Search documents by name..." className="card w-full h-11 pl-10 pr-3 text-sm outline-none placeholder:text-[#6f6a93] focus:ring-2 ring-[#0FB5A6]" /></div>
          {shown.length === 0 ? <Card><Empty icon="doc" title="No documents found" hint="Try another name or upload a new file." /></Card> : (
            <div className="grid grid-cols-3 gap-4">
              {shown.map((d) => (
                <button key={d.id} onClick={() => { setSel(d); setSum('idle') }} className={cn('card p-4 text-left hover:-translate-y-1 hover:shadow-2xl transition', sel.id === d.id && 'ring-2 ring-[#0FB5A6]')} style={{ borderTop: `4px solid ${ACCENT.docs}` }}>
                  <div className="flex justify-between"><IconTile n="doc" color={ACCENT.docs} s={38} /><Tag tone={d.type === 'PDF' ? 'red' : 'violet'}>{d.type}</Tag></div>
                  <p className="font-semibold text-sm mt-3 line-clamp-2 min-h-10">{d.name}</p>
                  <p className="text-xs text-[#5b5680] mt-1">{d.pages} pages - {d.size} - {d.date}</p>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="space-y-4">
          <Card accent={ACCENT.docs} className="p-5">
            <div className="flex justify-between items-start gap-3"><div><p className="text-xs font-bold uppercase text-[#5b5680]">Preview</p><h2 className="font-bold leading-snug">{sel.name}</h2></div>
              <Button variant="secondary" icon="spark" loading={sum === 'loading'} onClick={() => { setSum('loading'); setTimeout(() => setSum('done'), 1100) }}>Summarize</Button></div>
            <div className="mt-3 rounded-xl bg-[#F3F1FA] p-4 h-40 overflow-hidden relative">
              <div className="bg-white rounded-md shadow p-4 h-full text-[11px] text-[#4d4875] leading-relaxed"><p className="font-bold text-[#1E1B3A] text-xs mb-1">Page 1 of {sel.pages}</p>Department of Computer Science & Engineering. This document outlines regulations, responsibilities and timelines for the academic year. Section 1: Scope. Section 2: Attendance and assessment. Section 3: Reporting requirements...</div>
            </div>
            {sum === 'done' && <div className="mt-3 rounded-xl bg-[#E3F8F5] border border-[#A8E6DE] p-3 text-sm pop"><p className="font-bold text-[#05645B]">Summary</p><p className="mt-1">Defines attendance (75% minimum), internal assessment weightage (40%), and reporting timelines for the academic year. Key dates are on pages 3 and 12.</p></div>}
          </Card>
          <Card accent={ACCENT.chat} className="p-5">
            <h3 className="font-bold mb-3">Ask this document</h3>
            <div className="space-y-3 max-h-56 overflow-y-auto scroll-thin">
              {chat.map((c, i) => (
                <div key={i} className="space-y-2">
                  <p className="ml-10 rounded-xl bg-[#EADFFF] text-[#2a1060] px-3 py-2 text-sm font-medium">{c.q}</p>
                  <div className="mr-6 rounded-xl bg-[#F3F1FA] px-3 py-2 text-sm">{c.a}<div className="flex gap-1.5 mt-2">{c.refs.map((r) => <Tag key={r} tone="green">{r}</Tag>)}</div></div>
                </div>
              ))}
              {thinking && <div className="flex items-center gap-2 text-sm text-[#4d4875]"><Spinner />Searching the document...</div>}
            </div>
            <form onSubmit={send} className="flex gap-2 mt-3"><input value={ask} onChange={(e) => setAsk(e.target.value)} aria-label="Ask this document" placeholder="Ask about this document..." className="flex-1 h-10 rounded-[10px] border border-[#CFC8E8] px-3 text-sm outline-none focus:border-[#7B2FF7] placeholder:text-[#6f6a93]" /><Button aria-label="Send" icon="send" /></form>
          </Card>
        </div>
      </div>
    </div>
  )
}
