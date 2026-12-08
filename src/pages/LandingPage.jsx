import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { useTheme } from '../context/ThemeContext'

/* ── Icons ─────────────────────────────────────────────────── */
const CheckIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={`${className} stroke-brand-500 fill-none stroke-2 flex-shrink-0`}><polyline points="20 6 9 17 4 12"/></svg>
)
const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-amber-400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
)
const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
)

/* ── Logo ──────────────────────────────────────────────────── */
const Logo = () => (
  <div className="flex items-center gap-2.5">
    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 text-white grid place-items-center shadow-[0_4px_14px_rgba(29,91,240,.35)]">
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
    </div>
    <span className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-white">
      Invoice<em className="not-italic text-gradient">Chaser</em>
    </span>
  </div>
)

/* ── Section heading ───────────────────────────────────────── */
function SectionHeading({ eyebrow, title, sub, dark = false }) {
  return (
    <Reveal className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
      <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[.1em] uppercase px-3.5 py-1.5 rounded-full mb-4 border ${
        dark
          ? 'text-brand-300 bg-brand-500/10 border-brand-400/20'
          : 'text-brand-600 bg-brand-50 border-brand-100 dark:text-brand-300 dark:bg-brand-500/10 dark:border-brand-400/20'
      }`}>
        {eyebrow}
      </span>
      <h2 className={`font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.02em] leading-[1.15] ${dark ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-[15px] leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>{sub}</p>}
    </Reveal>
  )
}

/* ════════════════════════════════════════════════════════════
   LANDING PAGE
   ════════════════════════════════════════════════════════════ */
export default function LandingPage() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <div className="min-h-screen bg-[#f7f9fc] dark:bg-[#0a1730] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-[#0a1730]/85 backdrop-blur-xl border-b border-slate-200/70 dark:border-white/10 shadow-[0_4px_24px_rgba(15,23,42,.06)]'
          : 'bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[68px] flex items-center gap-6">
          <Link to="/" aria-label="InvoiceChaser home"><Logo /></Link>

          <nav className="hidden md:flex items-center gap-1 mx-auto">
            {navLinks.map(l => (
              <a key={l.href} href={l.href}
                className="px-3 py-2 rounded-lg text-[13.5px] font-medium text-slate-500 dark:text-slate-400 hover:text-brand-700 dark:hover:text-brand-300 hover:bg-brand-50 dark:hover:bg-white/5 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 ml-auto md:ml-0">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 grid place-items-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-300 bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:border-brand-300 dark:hover:border-brand-400/40 transition-all"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
              )}
            </button>
            <Link to="/login" className="hidden md:block text-[13.5px] font-medium text-slate-500 dark:text-slate-400 hover:text-brand-700 dark:hover:text-brand-300 px-3 py-2 rounded-lg hover:bg-brand-50 dark:hover:bg-white/5 transition-colors">
              Login
            </Link>
            <Link to="/register" className="hidden md:inline-flex">
              <Button variant="primary" size="sm" className="font-semibold !rounded-xl">Get Started</Button>
            </Link>
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="md:hidden w-9 h-9 grid place-items-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-brand-50 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <div className="relative w-5 h-5">
                <span className={`absolute left-0 w-5 h-[2px] bg-current rounded-full transition-all duration-300 ${menuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-[6px]'}`}/>
                <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-5 h-[2px] bg-current rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'}`}/>
                <span className={`absolute left-0 w-5 h-[2px] bg-current rounded-full transition-all duration-300 ${menuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-[6px] top-auto'}`}/>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <nav className="px-5 pb-5 pt-2 bg-white/95 dark:bg-[#0b1a33]/95 backdrop-blur-xl border-t border-slate-200/70 dark:border-white/10 flex flex-col">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="px-3 py-3.5 text-[15px] font-medium text-slate-700 dark:text-slate-200 border-b border-slate-100 dark:border-white/5 last:border-0 hover:text-brand-700 dark:hover:text-brand-300 transition-colors">
                {l.label}
              </a>
            ))}
            <div className="pt-4 space-y-2.5">
              <Link to="/login" onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 rounded-xl text-sm font-semibold hover:bg-brand-50 dark:hover:bg-white/5 transition-colors">
                Login
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-brand-700 to-brand-500 text-white rounded-xl text-sm font-semibold shadow-[0_8px_20px_rgba(29,91,240,.3)]">
                Get Started Free
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-[68px]">
        {/* ambient background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-brand-500/15 dark:bg-brand-600/20 blur-[130px] animate-drift" />
          <div className="absolute top-20 -right-52 w-[620px] h-[620px] rounded-full bg-indigo-400/15 dark:bg-indigo-500/15 blur-[140px] animate-drift" style={{ animationDelay: '-6s' }} />
          <div className="absolute bottom-0 left-1/3 w-[480px] h-[480px] rounded-full bg-cyan-400/10 dark:bg-cyan-500/10 blur-[120px] animate-drift" style={{ animationDelay: '-11s' }} />
          <div className="absolute inset-0 opacity-[.5] dark:opacity-[.35]"
            style={{
              backgroundImage: 'linear-gradient(rgba(100,116,139,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,.08) 1px, transparent 1px)',
              backgroundSize: '52px 52px',
              maskImage: 'radial-gradient(ellipse 90% 70% at 50% 0%, #000 30%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse 90% 70% at 50% 0%, #000 30%, transparent 75%)',
            }}
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24 grid lg:grid-cols-[1.05fr_.95fr] gap-12 lg:gap-8 items-center">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2 bg-white/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 backdrop-blur px-4 py-1.5 rounded-full text-[11.5px] font-semibold tracking-[.06em] uppercase text-slate-600 dark:text-slate-300 mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Trusted by 500+ businesses
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display font-bold text-[2.4rem] leading-[1.08] sm:text-6xl lg:text-[4rem] tracking-[-0.03em] text-slate-900 dark:text-white">
                Stop chasing payments.<br className="hidden sm:block" />
                <span className="relative inline-block">
                  <span className="text-gradient">Start getting paid.</span>
                  <svg viewBox="0 0 320 14" className="absolute -bottom-2 left-0 w-full h-[10px] text-brand-500/70 dark:text-brand-400/70" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 10 Q 160 -4 317 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="text-slate-500 dark:text-slate-300 text-[15.5px] sm:text-base max-w-[480px] mx-auto lg:mx-0 mt-6 mb-9 leading-relaxed">
                Automated reminders, smart invoicing, and real-time tracking — so invoices turn into payments without you lifting a finger.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-5">
                <Link to="/register" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto !rounded-xl font-semibold !px-7 !py-3.5 text-[15px]">
                    Get Started Free <ArrowIcon />
                  </Button>
                </Link>
                <Link to="/demo" className="w-full sm:w-auto">
                  <Button variant="default" size="lg" className="w-full sm:w-auto !rounded-xl font-semibold !px-7 !py-3.5 text-[15px] dark:!bg-white/5 dark:!border-white/10 dark:!text-slate-200">
                    Live Demo
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1.5 mb-10">
                {['No credit card required', '14-day free trial', 'Cancel anytime'].map(t => (
                  <span key={t} className="inline-flex items-center gap-1.5 text-[12px] font-medium text-slate-500 dark:text-slate-400">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-emerald-500 fill-none stroke-[2.5]"><polyline points="20 6 9 17 4 12"/></svg>
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="flex items-center justify-center lg:justify-start gap-8 sm:gap-10 mb-8">
                {[
                  ['60%', 'Faster payments'],
                  ['500+', 'Businesses'],
                  ['$2M+', 'Invoiced'],
                ].map(([v, l]) => (
                  <div key={l} className="flex flex-col items-center lg:items-start">
                    <strong className="font-display text-xl sm:text-2xl text-slate-900 dark:text-white">{v}</strong>
                    <span className="text-[11.5px] text-slate-400 dark:text-slate-500 mt-0.5">{l}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[.1em] text-slate-400 dark:text-slate-500 mr-1">Collect via</span>
                {['Stripe', 'Paynow', 'EcoCash', 'Bank Transfer'].map(p => (
                  <span key={p} className="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/80 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300">
                    {p}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Product visual */}
          <Reveal delay={200} className="relative hidden lg:block">
            <div className="relative h-[420px]">
              {/* glow behind card */}
              <div className="absolute inset-[10%_4%] rounded-full bg-brand-500/25 dark:bg-brand-500/20 blur-[80px]" />

              {/* Main invoice card */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] bg-white/90 dark:bg-[#12233f]/90 border border-slate-200/80 dark:border-white/10 backdrop-blur-xl rounded-2xl shadow-[0_24px_70px_rgba(13,42,110,.18)] dark:shadow-[0_24px_70px_rgba(0,0,0,.5)] p-5 animate-float">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-600 to-brand-400 grid place-items-center">
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                    </div>
                    <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">Invoice #1042</span>
                  </div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-400/20">Paid</span>
                </div>
                <div className="space-y-2.5 mb-4">
                  {[
                    ['Website redesign', '$1,200.00'],
                    ['Hosting — Q3', '$240.00'],
                  ].map(([item, amt]) => (
                    <div key={item} className="flex justify-between text-[12.5px]">
                      <span className="text-slate-500 dark:text-slate-400">{item}</span>
                      <span className="font-medium text-slate-700 dark:text-slate-200 tabular-nums">{amt}</span>
                    </div>
                  ))}
                  <div className="border-t border-slate-100 dark:border-white/10 pt-2.5 flex justify-between">
                    <span className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-200">Total</span>
                    <span className="text-[14px] font-bold text-slate-900 dark:text-white tabular-nums">$1,440.00</span>
                  </div>
                </div>
                {/* payment progress */}
                <div>
                  <div className="flex justify-between text-[10.5px] text-slate-400 dark:text-slate-500 mb-1.5">
                    <span>Payment progress</span><span>100%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-gradient-to-r from-brand-600 to-emerald-400" />
                  </div>
                </div>
              </div>

              {/* Floating chips */}
              {[
                { cls: 'top-[4%] -left-[2%]', delay: '0s', ring: true, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Invoice #1043', sub: 'Reminder sent · Acme Corp' },
                { cls: 'top-[38%] -right-[4%]', delay: '1.5s', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', title: 'Payment received', sub: 'EcoCash · $86.50' },
                { cls: 'bottom-[6%] left-[6%]', delay: '3s', icon: 'M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', title: '3 reminders queued', sub: 'Next send: tomorrow 9:00' },
                { cls: '-top-[2%] right-[12%]', delay: '2.2s', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z', title: 'Invoice viewed', sub: 'Acme Corp · 2m ago' },
              ].map((c, i) => (
                <div key={i}
                  className={`absolute ${c.cls} flex items-center gap-3 bg-white/90 dark:bg-[#16294a]/90 border border-slate-200/80 dark:border-white/10 backdrop-blur-xl rounded-xl px-3.5 py-2.5 shadow-[0_10px_30px_rgba(13,42,110,.14)] dark:shadow-[0_10px_30px_rgba(0,0,0,.45)] animate-float-slow`}
                  style={{ animationDelay: c.delay }}
                >
                  <div className="relative w-8 h-8 rounded-lg bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-300 grid place-items-center flex-shrink-0">
                    {c.ring && <span className="absolute inset-0 rounded-lg border border-emerald-400/50 animate-pulse-ring" />}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d={c.icon}/></svg>
                  </div>
                  <div>
                    <strong className="block text-[11.5px] text-slate-800 dark:text-slate-100 leading-tight">{c.title}</strong>
                    <span className="text-[10.5px] text-slate-400 dark:text-slate-500 leading-tight">{c.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Mobile product visual */}
        <div className="relative lg:hidden px-5 pb-12 -mt-2">
          <div className="max-w-[400px] mx-auto bg-white/90 dark:bg-[#12233f]/90 border border-slate-200/80 dark:border-white/10 backdrop-blur-xl rounded-2xl p-5 shadow-[0_20px_50px_rgba(13,42,110,.16)] dark:shadow-[0_20px_50px_rgba(0,0,0,.5)]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-600 to-brand-400 grid place-items-center">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <span className="text-[13px] font-semibold text-slate-800 dark:text-slate-100">Invoice #1042</span>
              </div>
              <span className="text-[10.5px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-400/20">Paid</span>
            </div>
            <div className="space-y-2.5 mb-4">
              {[['Website redesign', '$1,200.00'], ['Hosting — Q3', '$240.00']].map(([item, amt]) => (
                <div key={item} className="flex justify-between text-[12.5px]">
                  <span className="text-slate-500 dark:text-slate-400">{item}</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200 tabular-nums">{amt}</span>
                </div>
              ))}
              <div className="border-t border-slate-100 dark:border-white/10 pt-2.5 flex justify-between">
                <span className="text-[12.5px] font-semibold text-slate-700 dark:text-slate-200">Total</span>
                <span className="text-[14px] font-bold text-slate-900 dark:text-white tabular-nums">$1,440.00</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/60 dark:border-emerald-400/20 rounded-xl px-3.5 py-2.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-emerald-500"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span className="text-[12px] font-medium text-emerald-700 dark:text-emerald-400">Payment received via EcoCash</span>
            </div>
          </div>
        </div>

        {/* bottom fade into next section */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-[#f7f9fc] dark:to-[#0a1730] pointer-events-none" />
      </section>

      {/* ── Payment methods strip ──────────────────────────────── */}
      <section className="relative z-10 -mt-6 pb-4">
        <Reveal className="max-w-[900px] mx-auto px-5">
          <div className="bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 backdrop-blur rounded-2xl px-6 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <span className="text-[11px] font-semibold uppercase tracking-[.12em] text-slate-400 dark:text-slate-500">Get paid via</span>
            {['Stripe', 'Paynow', 'EcoCash', 'Bank Transfer', 'Visa · Mastercard'].map(m => (
              <span key={m} className="text-[13px] font-semibold text-slate-500 dark:text-slate-400 tracking-wide">{m}</span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Features — bento grid ──────────────────────────────── */}
      <section id="features" className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <SectionHeading
          eyebrow="Features"
          title={<>Everything you need to <span className="text-gradient">get paid</span></>}
          sub="Powerful tools designed to streamline your invoicing and improve cash flow — without the busywork."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5">
          {/* Large: automated reminders */}
          <Reveal className="sm:col-span-2 lg:col-span-4 lg:row-span-2">
            <div className="group relative h-full bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 rounded-3xl p-6 sm:p-8 overflow-hidden hover:border-brand-300 dark:hover:border-brand-400/30 hover:shadow-[0_20px_50px_rgba(13,42,110,.12)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,.4)] transition-all duration-300">
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-brand-500/10 dark:bg-brand-500/15 blur-3xl group-hover:bg-brand-500/20 transition-colors duration-500" />
              <div className="relative flex flex-col sm:flex-row gap-6 h-full">
                <div className="flex-1">
                  <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-300 grid place-items-center mb-5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white mb-2">Automated Reminders</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
                    Never chase a payment again. Smart reminders fire on schedule — before due, on due, and after — until the invoice is paid.
                  </p>
                </div>
                {/* mini timeline visual */}
                <div className="sm:w-[220px] flex-shrink-0 flex flex-col justify-center gap-0">
                  {[
                    ['Invoice sent', 'Day 0', true],
                    ['Friendly reminder', 'Day 7', true],
                    ['Second notice', 'Day 14', false],
                    ['Final notice', 'Day 21', false],
                  ].map(([label, day, done], i) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="flex flex-col items-center">
                        <div className={`w-2.5 h-2.5 rounded-full border-2 ${done ? 'bg-emerald-500 border-emerald-500' : 'bg-transparent border-slate-300 dark:border-slate-600'}`} />
                        {i < 3 && <div className={`w-px h-6 ${done ? 'bg-emerald-400/60' : 'bg-slate-200 dark:bg-white/10'}`} />}
                      </div>
                      <div className="pb-4 last:pb-0">
                        <div className="text-[12.5px] font-medium text-slate-700 dark:text-slate-200">{label}</div>
                        <div className="text-[11px] text-slate-400 dark:text-slate-500">{day}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Smart invoicing */}
          <Reveal delay={60} className="lg:col-span-2">
            <FeatureCard
              icon="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8"
              title="Smart Invoicing"
              desc="Professional invoices in seconds — templates, automatic totals, tax and discounts handled for you."
            />
          </Reveal>

          {/* Real-time tracking */}
          <Reveal delay={120} className="lg:col-span-2">
            <FeatureCard
              icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              title="Real-time Tracking"
              desc="Live status, payment history, and overdue accounts — all from one dashboard."
            />
          </Reveal>

          {/* Payment gateways */}
          <Reveal delay={180} className="lg:col-span-2">
            <FeatureCard
              icon="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
              title="Multiple Gateways"
              desc="Stripe, Paynow, EcoCash and bank transfers — local methods with global reach."
            />
          </Reveal>

          {/* Customer portal */}
          <Reveal delay={240} className="sm:col-span-2 lg:col-span-2">
            <FeatureCard
              icon="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M13 7a4 4 0 11-8 0 4 4 0 018 0z"
              title="Customer Portal"
              desc="Clients view, download and pay invoices from a branded self-service portal — fewer 'where's my invoice?' emails."
            />
          </Reveal>

          {/* API + BOQ */}
          <Reveal delay={300} className="sm:col-span-2 lg:col-span-2">
            <FeatureCard
              icon="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              title="API & BOQ/BOM Engine"
              desc="Integrate via a simple billed-per-use API, and estimate materials with the built-in BOQ/BOM engine."
            />
          </Reveal>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────── */}
      <section id="how-it-works" className="relative bg-slate-100/70 dark:bg-white/[0.02] border-y border-slate-200/70 dark:border-white/5 py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-60 dark:opacity-30"
          style={{
            backgroundImage: 'radial-gradient(rgba(100,116,139,.12) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000, transparent 75%)',
          }}
        />
        <div className="relative max-w-[1000px] mx-auto px-5 sm:px-[4%]">
          <SectionHeading
            eyebrow="How It Works"
            title="From invoice to payment in three steps"
            sub="Set it up once. InvoiceChaser handles the rest."
          />
          <div className="relative grid md:grid-cols-3 gap-6 md:gap-8">
            {/* connector line */}
            <div className="hidden md:block absolute top-0 left-[16%] right-[16%] border-t-2 border-dashed border-slate-300/80 dark:border-white/15" />
            {[
              {
                n: '1', title: 'Create your invoice',
                desc: 'Pick a template, add your client and line items. Totals, tax and currency are calculated automatically.',
                icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
              },
              {
                n: '2', title: 'We chase it for you',
                desc: 'Reminders go out automatically on the schedule you choose — polite nudges that actually get responses.',
                icon: 'M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
              },
              {
                n: '3', title: 'Get paid, tracked live',
                desc: 'Clients pay through their preferred gateway. Every payment updates your dashboard in real time.',
                icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
              },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 120} className="relative">
                <div className="text-center h-full bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 rounded-3xl p-7 pt-14 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(13,42,110,.12)] dark:hover:shadow-[0_20px_44px_rgba(0,0,0,.4)] transition-all duration-300">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 text-white grid place-items-center shadow-[0_10px_24px_rgba(29,91,240,.35)] border-4 border-slate-100 dark:border-[#0e1f3a]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-7 h-7"><path d={s.icon}/></svg>
                  </div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white mt-3 mb-2 text-[16px]">{s.title}</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats band ─────────────────────────────────────────── */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 px-8 py-12 sm:py-14 text-white">
            <div className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(255,255,255,.18), transparent 45%), radial-gradient(circle at 8% 95%, rgba(255,255,255,.1), transparent 40%)',
              }}
            />
            <div className="absolute inset-0 opacity-[.13]"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
                maskImage: 'radial-gradient(ellipse at 70% 30%, #000 20%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 70% 30%, #000 20%, transparent 70%)',
              }}
            />
            <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 text-center">
              {[
                ['60%', 'Faster payment collection'],
                ['500+', 'Businesses onboard'],
                ['$2M+', 'Invoices processed'],
                ['99.9%', 'Platform uptime'],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display font-bold text-3xl sm:text-4xl mb-1.5">{v}</div>
                  <div className="text-[12.5px] text-brand-100/90">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Pricing ────────────────────────────────────────────── */}
      <section id="pricing" className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          sub="Choose the plan that fits your business. No hidden fees — cancel anytime."
        />
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto items-stretch">
          {/* Starter */}
          <Reveal>
            <div className="h-full bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 rounded-3xl p-7 flex flex-col hover:shadow-[0_20px_44px_rgba(13,42,110,.1)] dark:hover:shadow-[0_20px_44px_rgba(0,0,0,.4)] hover:-translate-y-1 transition-all duration-300">
              <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">Starter</h3>
              <div className="font-display font-bold text-[2.6rem] leading-none text-slate-900 dark:text-white mt-3 mb-1">$4.99<span className="text-base text-slate-400 dark:text-slate-500 font-normal">/mo</span></div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">For freelancers</p>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2.5 mb-9 flex-1">
                {['100 invoices/month','Email reminders','PDF export','Basic analytics','Customer management'].map(f => (
                  <li key={f} className="flex items-center gap-2.5"><CheckIcon />{f}</li>
                ))}
              </ul>
              <Link to="/register?plan=starter" className="block">
                <Button variant="default" className="w-full font-semibold justify-center !rounded-xl dark:!bg-white/5 dark:!border-white/10 dark:!text-slate-200">Get Started</Button>
              </Link>
            </div>
          </Reveal>

          {/* Professional — featured */}
          <Reveal delay={120}>
            <div className="relative h-full bg-gradient-to-b from-brand-700 to-brand-800 border border-brand-500/60 rounded-3xl p-7 flex flex-col text-white shadow-[0_20px_50px_rgba(13,42,110,.3)] md:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-brand-800 font-bold text-[10.5px] px-4 py-1.5 rounded-full tracking-[.08em] uppercase whitespace-nowrap shadow-md">Most Popular</div>
              <h3 className="font-display font-semibold text-lg">Professional</h3>
              <div className="font-display font-bold text-[2.6rem] leading-none mt-3 mb-1">$11.99<span className="text-base text-brand-200 font-normal">/mo</span></div>
              <p className="text-sm text-brand-100 mb-7">For growing businesses</p>
              <ul className="text-sm text-brand-50 space-y-2.5 mb-9 flex-1">
                {['Unlimited invoices','Full automation','BOQ/BOM Engine','API access','Advanced analytics','Priority support'].map(f => (
                  <li key={f} className="flex items-center gap-2.5"><CheckIcon className="w-4 h-4 stroke-brand-200" />{f}</li>
                ))}
              </ul>
              <Link to="/register?plan=professional" className="block">
                <Button variant="default" className="w-full bg-white text-brand-800 border-transparent hover:bg-white/95 font-semibold justify-center !rounded-xl">Get Started</Button>
              </Link>
            </div>
          </Reveal>

          {/* Business */}
          <Reveal delay={240}>
            <div className="h-full bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 rounded-3xl p-7 flex flex-col hover:shadow-[0_20px_44px_rgba(13,42,110,.1)] dark:hover:shadow-[0_20px_44px_rgba(0,0,0,.4)] hover:-translate-y-1 transition-all duration-300">
              <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">Business</h3>
              <div className="font-display font-bold text-[2.6rem] leading-none text-slate-900 dark:text-white mt-3 mb-1">$29.99<span className="text-base text-slate-400 dark:text-slate-500 font-normal">/mo</span></div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">For teams & agencies</p>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2.5 mb-9 flex-1">
                {['Multi-user access (5 users)','White-label invoices','Team collaboration','Custom branding','Priority support','SLA guarantee'].map(f => (
                  <li key={f} className="flex items-center gap-2.5"><CheckIcon />{f}</li>
                ))}
              </ul>
              <Link to="/register?plan=business" className="block">
                <Button variant="default" className="w-full font-semibold justify-center !rounded-xl dark:!bg-white/5 dark:!border-white/10 dark:!text-slate-200">Get Started</Button>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Enterprise + Lifetime */}
        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto mt-5 items-stretch">
          <Reveal>
            <div className="relative h-full rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 p-8 text-white overflow-hidden shadow-[0_20px_44px_rgba(13,42,110,.2)]">
              <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(255,255,255,.18), transparent 45%)' }} />
              <div className="relative flex flex-col h-full">
                <span className="inline-block self-start px-3 py-1 bg-white/15 border border-white/20 text-white rounded-full text-[10.5px] font-bold tracking-[.08em] uppercase mb-4">Custom Solution</span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mb-3 tracking-[-0.02em]">Enterprise</h3>
                <p className="text-brand-100/90 text-sm mb-5 leading-relaxed flex-1">Tailored for large organizations — dedicated support, custom SLAs and flexible integrations built around how your business works.</p>
                <ul className="text-sm text-white space-y-2 mb-7">
                  {['Dedicated account manager','Custom SLA & integrations','Unlimited team users'].map(f => (
                    <li key={f} className="flex items-center gap-2.5"><CheckIcon className="w-4 h-4 stroke-brand-200" />{f}</li>
                  ))}
                </ul>
                <Link to="/register?plan=enterprise" className="block">
                  <Button variant="default" className="w-full bg-white/10 border-white/25 text-white hover:bg-white/20 font-semibold justify-center !rounded-xl backdrop-blur">Contact Us</Button>
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full bg-white dark:bg-white/[0.03] border-2 border-brand-500/50 dark:border-brand-500/40 rounded-3xl p-8 flex flex-col md:flex-row md:items-center gap-6 shadow-[0_20px_44px_rgba(13,42,110,.1)] dark:shadow-[0_20px_44px_rgba(0,0,0,.35)]">
              <div className="flex-1">
                <span className="inline-block px-3 py-1 bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 rounded-full text-[10.5px] font-bold tracking-[.08em] uppercase mb-4">Once-off Payment</span>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-3 tracking-[-0.02em]">Lifetime Plan</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-5 leading-relaxed">Pay once, use InvoiceChaser forever. Unlimited usage under a fair usage policy — no subscriptions, no recurring fees.</p>
                <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                  {['Everything in Professional','Unlimited monthly usage (Fair Usage Policy applies)','All future updates included, forever'].map(f => (
                    <li key={f} className="flex items-center gap-2.5"><CheckIcon />{f}</li>
                  ))}
                </ul>
              </div>
              <div className="md:w-48 md:text-right flex-shrink-0">
                <div className="font-display font-bold text-4xl text-slate-900 dark:text-white mb-1">$89<span className="text-base text-slate-400 dark:text-slate-500 font-normal"> once</span></div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">Then free, forever</p>
                <Link to="/register?plan=lifetime" className="block">
                  <Button variant="primary" className="w-full font-semibold justify-center !rounded-xl">Get Lifetime Access</Button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────── */}
      <section className="relative bg-slate-100/70 dark:bg-white/[0.02] border-y border-slate-200/70 dark:border-white/5 py-20 sm:py-28 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Testimonials"
            title="Loved by businesses worldwide"
            sub="See what our customers have to say about InvoiceChaser."
          />
          <div className="grid md:grid-cols-3 gap-5">
            {[
              ['SM', 'Sarah Mitchell', 'CEO, TechStart Inc', 'InvoiceChaser has transformed how we handle payments. Our overdue rate dropped by 60% in the first month.'],
              ['JC', 'James Chen', 'Freelance Designer', 'The automated reminders are a game-changer. I used to spend hours chasing payments. Now it happens automatically.'],
              ['EK', 'Emily Kim', 'Founder, Creative Studio', 'Simple, elegant, and effective. InvoiceChaser does exactly what it promises. Best investment for our business.'],
            ].map(([ini, name, role, quote], i) => (
              <Reveal key={name} delay={i * 120}>
                <figure className="h-full bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 rounded-3xl p-7 flex flex-col hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(13,42,110,.1)] dark:hover:shadow-[0_20px_44px_rgba(0,0,0,.4)] transition-all duration-300">
                  <div className="flex items-center gap-1 mb-5">{[...Array(5)].map((_, j) => <StarIcon key={j} />)}</div>
                  <blockquote className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-7 flex-1">"{quote}"</blockquote>
                  <figcaption className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-400 text-white flex items-center justify-center font-bold text-sm">{ini}</div>
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white text-sm">{name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{role}</div>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────── */}
      <section id="faq" className="max-w-[800px] mx-auto px-5 sm:px-[4%] py-20 sm:py-28">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          sub="Got questions? We've got answers."
        />
        <div className="space-y-3">
          {[
            ['How does the free trial work?', 'Every new account gets 14 days of full access — every feature, no credit card required. When the trial ends, choose a plan to keep going. Your data stays safe either way.'],
            ['Can I switch plans later?', 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and we prorate the difference.'],
            ['What payment methods do you accept?', 'We accept Stripe, Paynow (for Zimbabwe), EcoCash, and major credit cards. All payments are secure and encrypted.'],
            ['Does it work for Zimbabwean businesses?', 'Absolutely — Paynow and EcoCash support means your clients can pay with the methods they already use, while you get paid in your preferred currency.'],
            ['Is my data secure?', 'Yes. We use industry-standard encryption, row-level security, and your data is stored securely on Supabase with automated backups.'],
            ['Can I export my invoices and client data?', 'Anytime. Download professional PDFs per invoice, or export your full client and invoice history whenever you need it.'],
          ].map(([q, a], i) => {
            const open = openFaq === i
            return (
              <Reveal key={q} delay={i * 60}>
                <div className={`bg-white dark:bg-white/[0.03] border rounded-2xl transition-all duration-300 ${open ? 'border-brand-300 dark:border-brand-400/40 shadow-[0_10px_30px_rgba(13,42,110,.08)] dark:shadow-[0_10px_30px_rgba(0,0,0,.3)]' : 'border-slate-200/80 dark:border-white/10'}`}>
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-semibold text-[14.5px] text-slate-900 dark:text-white">{q}</span>
                    <span className={`w-8 h-8 rounded-lg grid place-items-center flex-shrink-0 transition-all duration-300 ${open ? 'bg-brand-600 text-white rotate-45' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'}`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="w-4 h-4"><path d="M12 5v14M5 12h14"/></svg>
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-[13.5px] text-slate-500 dark:text-slate-400 leading-relaxed">{a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-800 via-brand-700 to-indigo-600 px-8 py-16 sm:py-20 text-center text-white shadow-[0_24px_60px_rgba(13,42,110,.3)]">
            <div className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(255,255,255,.2), transparent 45%), radial-gradient(circle at 10% 90%, rgba(255,255,255,.1), transparent 40%)',
              }}
            />
            <div className="absolute inset-0 opacity-[.12]"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
                maskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 70%)',
                WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, #000 20%, transparent 70%)',
              }}
            />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.02em] mb-5">Ready to get paid faster?</h2>
              <p className="text-brand-100 text-[15px] sm:text-base mb-10 max-w-xl mx-auto leading-relaxed">
                Join 500+ businesses already using InvoiceChaser to automate their invoicing and get paid on time.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/register" className="w-full sm:w-auto">
                  <Button variant="default" size="lg" className="w-full sm:w-auto bg-white text-brand-800 border-transparent hover:bg-white/95 font-semibold justify-center !rounded-xl !px-8">
                    Get Started Free <ArrowIcon />
                  </Button>
                </Link>
                <Link to="/demo" className="w-full sm:w-auto">
                  <Button variant="ghost" size="lg" className="w-full sm:w-auto !text-white !border-white/30 hover:!bg-white/10 hover:!border-white font-semibold !rounded-xl">
                    Live Demo
                  </Button>
                </Link>
              </div>
              <p className="mt-6 text-[12px] text-brand-200/80">14 days of full access free · No credit card required · Upgrade anytime</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-[#0a1120] text-slate-400 pt-16 pb-8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-12">
            <div className="col-span-2 md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 text-white grid place-items-center">
                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <span className="font-display font-bold text-base tracking-tight text-white">
                  Invoice<em className="not-italic text-brand-400">Chaser</em>
                </span>
              </div>
              <p className="text-[13px] leading-relaxed mb-5 max-w-[280px]">Automated invoice chasing and payment collection for modern businesses.</p>
              <div className="flex gap-2">
                {['Stripe', 'Paynow', 'EcoCash'].map(p => (
                  <span key={p} className="text-[10.5px] font-semibold px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-400">{p}</span>
                ))}
              </div>
            </div>
            {[
              ['Product', [['Features', '#features'], ['How It Works', '#how-it-works'], ['Pricing', '#pricing'], ['API Access', '#features']]],
              ['Company', [['Live Demo', '/demo'], ['Terms', '/terms'], ['Login', '/login'], ['Get Started', '/register']]],
              ['Resources', [['Documentation', '#'], ['Help Center', '#'], ['Status', '#'], ['Privacy', '#']]],
            ].map(([h, links]) => (
              <div key={h}>
                <h4 className="text-white font-display font-semibold text-sm mb-4">{h}</h4>
                <div className="flex flex-col">
                  {links.map(([l, href]) => (
                    <a key={l} href={href}
                      className="text-[13px] py-1.5 transition-all hover:text-white hover:translate-x-0.5">{l}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
            <span>© 2026 InvoiceChaser. All rights reserved.</span>
            <div className="flex gap-6">
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <Link to="/demo" className="hover:text-white transition-colors">Live Demo</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

/* ── Feature card ──────────────────────────────────────────── */
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="group h-full bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 rounded-3xl p-7 sm:p-8 flex flex-col hover:-translate-y-1 hover:border-brand-300 dark:hover:border-brand-400/30 hover:shadow-[0_20px_44px_rgba(13,42,110,.12)] dark:hover:shadow-[0_20px_44px_rgba(0,0,0,.4)] transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-500/15 text-brand-600 dark:text-brand-300 grid place-items-center mb-5 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path d={icon}/></svg>
      </div>
      <h3 className="font-display font-bold text-slate-900 dark:text-white text-[15.5px] mb-1.5">{title}</h3>
      <p className="text-slate-500 dark:text-slate-400 text-[13px] leading-relaxed">{desc}</p>
    </div>
  )
}
