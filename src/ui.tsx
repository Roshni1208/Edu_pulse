import { ReactNode, ButtonHTMLAttributes } from 'react'

export const cn = (...a: (string | false | undefined | null)[]) => a.filter(Boolean).join(' ')
export const ACCENT = { email: '#FF6B6B', docs: '#0FB5A6', tasks: '#FFB800', chat: '#7B2FF7' }

const P: Record<string, string> = {
  home: 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  doc: 'M7 3h8l4 4v14H7zM14 3v5h5M10 13h6M10 17h6',
  check: 'M4 12l5 5L20 6',
  chat: 'M4 5h16v11H9l-5 4z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-5-5',
  bell: 'M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 018 0v4',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',
  eyeoff: 'M3 3l18 18M10 6a9 9 0 012-1c6 0 10 7 10 7a17 17 0 01-3 3.7M6.5 7A17 17 0 002 12s4 7 10 7a9 9 0 004-1',
  menu: 'M4 6h16M4 12h16M4 18h16',
  plus: 'M12 5v14M5 12h14',
  spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  copy: 'M8 8h12v12H8zM4 4h12v3M4 4v12h3',
  refresh: 'M20 12a8 8 0 11-3-6.2M20 4v5h-5',
  upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  send: 'M4 12l16-8-6 16-3-7z',
  x: 'M6 6l12 12M18 6L6 18',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  alert: 'M12 4l9 16H3zM12 10v4M12 17v.01',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  chip: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  chevL: 'M15 6l-6 6 6 6',
  chevR: 'M9 6l6 6-6 6',
  user: 'M12 4a4 4 0 100 8 4 4 0 000-8zM4 21a8 8 0 0116 0',
  disk: 'M4 6c0-1.5 3.6-3 8-3s8 1.5 8 3-3.6 3-8 3-8-1.5-8-3zM4 6v12c0 1.5 3.6 3 8 3s8-1.5 8-3V6',
}
export function Icon({ n, s = 20, className }: { n: string; s?: number; className?: string }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={P[n]} />
    </svg>
  )
}

export function Spinner({ s = 16 }: { s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" className="animate-spin" aria-label="Loading">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".3" strokeWidth="3" fill="none" />
      <path d="M21 12a9 9 0 00-9-9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  )
}

type BProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'glass' | 'danger' | 'ghost'; loading?: boolean; icon?: string }
export function Button({ variant = 'primary', loading, icon, children, className, disabled, ...r }: BProps) {
  const v = {
    primary: 'bg-[#E6006F] text-white hover:bg-[#C70061] active:bg-[#A8004F] shadow-[0_6px_16px_-6px_#E6006F]',
    secondary: 'bg-[#EFEAFB] text-[#2a1a6b] hover:bg-[#E2D9F7] active:bg-[#D5C9F2]',
    glass: 'bg-white/15 text-white hover:bg-white/25 active:bg-white/30 border border-white/25',
    danger: 'bg-[#B3123A] text-white hover:bg-[#930E30] active:bg-[#7A0B28]',
    ghost: 'text-[#4b3a8f] hover:bg-[#EFEAFB] active:bg-[#E2D9F7]',
  }[variant]
  return (
    <button {...r} disabled={disabled || loading} className={cn('inline-flex items-center justify-center gap-2 rounded-[10px] px-4 h-10 text-sm font-semibold transition active:scale-[.98] disabled:opacity-60 disabled:cursor-not-allowed', v, className)}>
      {loading ? <Spinner /> : icon && <Icon n={icon} s={16} />}
      {children}
    </button>
  )
}

export function Card({ accent, className, children }: { accent?: string; className?: string; children: ReactNode }) {
  return <div className={cn('card overflow-hidden', className)} style={accent ? { borderTop: `4px solid ${accent}` } : undefined}>{children}</div>
}
export function IconTile({ n, color, s = 40 }: { n: string; color: string; s?: number }) {
  return (
    <span className="grid place-items-center rounded-xl shrink-0" style={{ width: s, height: s, background: color, color: color === '#FFB800' ? '#1E1B3A' : '#fff' }}>
      <Icon n={n} s={s * 0.5} />
    </span>
  )
}
export function Tag({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'red' | 'amber' | 'green' | 'violet' }) {
  const t = { neutral: 'bg-[#EEEAF8] text-[#3b2f78]', red: 'bg-[#FFE3E8] text-[#A10B35]', amber: 'bg-[#FFF0C2] text-[#6B4A00]', green: 'bg-[#D6F5EF] text-[#05645B]', violet: 'bg-[#EADFFF] text-[#4A15B0]' }[tone]
  return <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold', t)}>{children}</span>
}
export function Empty({ icon, title, hint }: { icon: string; title: string; hint?: string }) {
  return (
    <div className="grid place-items-center text-center py-10 px-6 text-[#5b5680]">
      <span className="grid place-items-center w-12 h-12 rounded-full bg-[#EFEAFB] text-[#6E2A9C] mb-3"><Icon n={icon} /></span>
      <p className="font-semibold text-[#1E1B3A]">{title}</p>
      {hint && <p className="text-sm mt-1">{hint}</p>}
    </div>
  )
}
export function ErrorNote({ children }: { children: ReactNode }) {
  return <div role="alert" className="flex items-start gap-2 rounded-[10px] bg-[#FFE3E8] text-[#8A0A2C] px-3 py-2.5 text-sm font-medium"><Icon n="alert" s={18} className="shrink-0 mt-px" />{children}</div>
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm font-semibold text-[#1E1B3A]"><span className="block mb-1.5">{label}</span>{children}</label>
}
export const inputCls = 'w-full h-11 rounded-[10px] border border-[#CFC8E8] bg-white px-3 text-sm text-[#1E1B3A] placeholder:text-[#6f6a93] hover:border-[#9d8fd6] focus:border-[#7B2FF7] outline-none transition'

export function Waves({ variant }: { variant: 'sunrise' | 'twilight' }) {
  const s = variant === 'sunrise'
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden>
      <path d="M0 620C220 540 420 720 700 650S1180 520 1440 600V900H0z" fill={s ? '#FF8028' : '#FF0060'} opacity=".14" />
      <path d="M0 720C260 650 480 800 760 740S1200 660 1440 730V900H0z" fill={s ? '#F64060' : '#7B2FF7'} opacity=".18" />
      <path d="M0 300C240 200 520 380 820 280S1240 140 1440 240" stroke="#fff" strokeOpacity=".1" strokeWidth="90" fill="none" />
      <path d="M0 420C300 340 560 500 880 400S1280 300 1440 380" stroke="#fff" strokeOpacity=".07" strokeWidth="60" fill="none" />
    </svg>
  )
}
export function Backdrop({ variant, children }: { variant: 'sunrise' | 'twilight'; children: ReactNode }) {
  return (
    <div className={cn('relative w-full h-full overflow-hidden grain', variant === 'sunrise' ? 'bg-sunrise' : 'bg-twilight')}>
      <Waves variant={variant} />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  )
}
