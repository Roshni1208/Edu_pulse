import { useState } from 'react'
import { Backdrop, Button, Field, Icon, inputCls, ErrorNote } from '../ui'
import { Logo } from '../Shell'

export default function Login({ onLogin }: { onLogin: () => void }) {
  const [u, setU] = useState('priya.nair')
  const [p, setP] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState(false)
  const [busy, setBusy] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr(false)
    setTimeout(() => { setBusy(false); p === 'sarvy123' ? onLogin() : setErr(true) }, 700)
  }
  return (
    <Backdrop variant="sunrise">
      <div className="grid grid-cols-2 h-full">
        <div className="relative flex flex-col justify-between p-14 text-white">
          <div className="flex items-center gap-3"><Logo size={44} /><span className="text-2xl font-extrabold" style={{ fontFamily: 'var(--font-head)' }}>Sarvy</span></div>
          <svg viewBox="0 0 600 300" className="w-full max-w-xl self-center" aria-hidden>
            <defs><radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFE0A3" /><stop offset=".6" stopColor="#FF8028" /><stop offset="1" stopColor="#F64060" /></radialGradient></defs>
            <circle cx="300" cy="190" r="150" fill="#FF8028" opacity=".25" /><circle cx="300" cy="190" r="105" fill="url(#sun)" />
            {[...Array(9)].map((_, i) => <line key={i} x1="300" y1="190" x2={300 + 230 * Math.cos(Math.PI + (i * Math.PI) / 8)} y2={190 + 230 * Math.sin(Math.PI + (i * Math.PI) / 8)} stroke="#fff" strokeOpacity=".18" strokeWidth="3" />)}
            <path d="M0 220C120 190 220 250 320 225S520 190 600 220V300H0z" fill="#C7008C" opacity=".75" />
            <path d="M0 255C140 225 260 285 380 255S540 240 600 260V300H0z" fill="#36004A" opacity=".85" />
            <g fill="#fff" opacity=".9"><rect x="262" y="205" width="76" height="40" rx="4" /><path d="M250 205l50-26 50 26z" /></g>
          </svg>
          <div>
            <h1 className="text-5xl font-extrabold leading-tight">Start your day<br />with clarity.</h1>
            <p className="mt-4 text-lg max-w-md text-white">Emails, documents and tasks - understood, summarised and organised before your first class. Privately, on your device.</p>
          </div>
        </div>
        <div className="grid place-items-center p-10">
          <form onSubmit={submit} className="card w-full max-w-md p-9 space-y-5" style={{ borderTop: '4px solid #E6006F' }}>
            <div><h2 className="text-3xl font-extrabold">Welcome back</h2><p className="text-[#4d4875] mt-1">Sign in to your faculty workspace.</p></div>
            {err && <ErrorNote>Incorrect username or password. Please try again.</ErrorNote>}
            <Field label="Username"><input className={inputCls} value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" /></Field>
            <Field label="Password">
              <div className="relative">
                <input className={inputCls + ' pr-11 ' + (err ? '!border-[#B3123A] !bg-[#FFF5F7]' : '')} type={show ? 'text' : 'password'} value={p} onChange={(e) => setP(e.target.value)} placeholder="Enter your password" aria-invalid={err} />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#4d4875] hover:bg-[#EFEAFB]"><Icon n={show ? 'eyeoff' : 'eye'} s={18} /></button>
              </div>
            </Field>
            <Button type="submit" loading={busy} className="w-full h-12 text-base">Sign in</Button>
            <p className="text-xs text-center text-[#5b5680]">Prototype hint: password is <b>sarvy123</b>. Any other password shows the error state.</p>
          </form>
        </div>
      </div>
    </Backdrop>
  )
}
