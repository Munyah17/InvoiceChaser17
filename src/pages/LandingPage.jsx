import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { useTheme } from '../context/ThemeContext'

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-brand-600 fill-none stroke-2 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
)

const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-amber-400 stroke-none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
)

const Logo = ({ dark = false }) => (
  <div className="flex items-center gap-2.5">
    <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-brand-600 to-brand-400 text-white grid place-items-center shadow-[0_4px_12px_rgba(29,91,240,.3)]">
      <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 w-[18px] h-[18px] fill-current">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    </div>
    <span className={`font-display font-bold text-base tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
      Invoice<em className="not-italic text-brand-600">Chaser</em>
    </span>
  </div>
)

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-[14px] border-b border-transparent transition-all"
        onMouseEnter={e => e.currentTarget.classList.add('border-[#e6ebf2]', 'shadow-[0_1px_4px_rgba(15,23,42,.05)]')}
        onMouseLeave={e => e.currentTarget.classList.remove('border-[#e6ebf2]', 'shadow-[0_1px_4px_rgba(15,23,42,.05)]')}
      >
        <div className="max-w-[1200px] mx-auto px-[4%] h-[62px] flex items-center gap-6">
          <Link to="/"><Logo /></Link>

          <nav className="hidden md:flex items-center gap-1 ml-auto">
            {navLinks.map(l => (
              <a key={l.href} href={l.href}
                className="px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-slate-500 hover:text-brand-700 hover:bg-brand-50 transition-all">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 ml-auto md:ml-0">
            <button
              onClick={toggleTheme}
              className="hidden sm:grid w-9 h-9 place-items-center rounded-[10px] text-slate-500 hover:text-brand-600 hover:bg-brand-50 border border-[#e6ebf2] transition-all"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
              )}
            </button>
            <Link to="/login" className="hidden md:block text-[13px] font-medium text-slate-500 hover:text-brand-700 px-2.5 py-1.5 rounded-lg hover:bg-brand-50 transition-all">
              Login
            </Link>
            <Link to="/register" className="hidden md:block">
              <Button variant="primary" size="sm" className="font-semibold">Get Started</Button>
            </Link>
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="md:hidden w-9 h-9 grid place-items-center rounded-[10px] text-slate-600 hover:bg-brand-50 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 border-t border-[#e6ebf2]' : 'max-h-0'}`}>
          <nav className="px-[4%] py-2 bg-white flex flex-col">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="px-2 py-3 text-sm font-medium text-slate-700 border-b border-[#e6ebf2] last:border-0 hover:text-brand-700">
                {l.label}
              </a>
            ))}
            <div className="pt-3 mt-1 space-y-2">
              <Link to="/login" onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full px-4 py-2.5 border border-[#e6ebf2] text-slate-700 rounded-[11px] text-sm font-semibold hover:bg-brand-50 transition-colors">
                Login
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-full px-4 py-2.5 bg-gradient-to-r from-brand-700 to-brand-600 text-white rounded-[11px] text-sm font-semibold shadow-[0_8px_20px_rgba(13,42,110,.25)]">
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative bg-brand-900 text-white overflow-hidden">
        {/* grid texture */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse at 30% 20%, #000 20%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 30% 20%, #000 20%, transparent 70%)',
          }}
        />
        <div className="relative max-w-[1200px] mx-auto px-[4%] py-16 sm:py-24 grid lg:grid-cols-[1.05fr_.95fr] gap-10 items-center">
          <div>
            <span className="inline-block bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[.07em] uppercase mb-5">
              Trusted by 500+ businesses
            </span>
            <h1 className="font-display font-bold text-[2.1rem] sm:text-5xl lg:text-[3.4rem] leading-[1.12] tracking-[-0.02em] mb-4">
              Stop chasing payments.<br/>
              <span className="bg-gradient-to-r from-[#9cc0ff] to-white bg-clip-text text-transparent">Start getting paid.</span>
            </h1>
            <p className="text-[#b9cdf5] text-[15px] max-w-[460px] mb-7 leading-relaxed">
              Automated payment reminders, smart invoicing, and real-time tracking. Join 500+ businesses that get paid on time, every time.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Link to="/register" className="w-full sm:w-auto">
                <Button variant="default" size="lg" className="w-full sm:w-auto bg-white text-brand-800 border-transparent hover:bg-white/95 font-semibold shadow-[0_8px_20px_rgba(0,0,0,.22)]">
                  Get Started Free
                </Button>
              </Link>
              <Link to="/request-demo" className="w-full sm:w-auto">
                <Button variant="ghost" size="lg" className="w-full sm:w-auto !text-white !border-white/30 hover:!bg-white/10 hover:!border-white font-semibold">
                  Request a Demo
                </Button>
              </Link>
            </div>
            <div className="flex gap-8">
              {[
                ['60%', 'Faster payments'],
                ['500+', 'Businesses'],
                ['$2M+', 'Invoices processed'],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col">
                  <strong className="font-display text-xl sm:text-2xl">{v}</strong>
                  <span className="text-xs text-[#9db8ef]">{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual — floating dashboard cards */}
          <div className="relative h-[300px] hidden lg:block">
            <div className="absolute inset-[6%_2%] rounded-full border border-white/15 bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,.12),rgba(255,255,255,.02)_60%,transparent_70%)] animate-[float_7s_ease-in-out_infinite]" />
            {[
              { cls: 'top-[6%] left-[4%]', delay: '0s', title: 'Invoice #1042', sub: 'Paid · $1,240.00', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
              { cls: 'top-[40%] right-0', delay: '1.4s', title: 'Reminder sent', sub: 'Client: Acme Corp', icon: 'M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9' },
              { cls: 'bottom-[4%] left-[14%]', delay: '2.6s', title: 'Payment received', sub: 'EcoCash · $86.50', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
            ].map((c, i) => (
              <div key={i}
                className={`absolute flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-md rounded-[13px] px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,.22)] animate-[float_6s_ease-in-out_infinite] ${c.cls}`}
                style={{ animationDelay: c.delay }}
              >
                <div className="w-9 h-9 rounded-[10px] bg-white/15 grid place-items-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-[18px] h-[18px]"><path d={c.icon}/></svg>
                </div>
                <div>
                  <strong className="block text-[13px]">{c.title}</strong>
                  <span className="text-xs text-[#aec6ff]">{c.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* wave */}
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-[54px] block">
          <path d="M0,40 C360,90 1080,-10 1440,40 L1440,70 L0,70 Z" fill="#f8fafc"/>
        </svg>
      </section>

      {/* ── Trust strip ────────────────────────────────────────── */}
      <section className="relative z-10 -mt-8 pb-2">
        <div className="max-w-[1200px] mx-auto px-[4%] grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', t: 'Automated chasing', s: 'Reminders sent on schedule' },
            { icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', t: 'Multiple gateways', s: 'Stripe, Paynow, EcoCash' },
            { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', t: 'Live analytics', s: 'Cash-flow at a glance' },
            { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', t: 'Bank-grade security', s: 'Encrypted, always' },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3 bg-white border border-[#e6ebf2] rounded-[14px] px-4 py-3.5 shadow-[0_6px_20px_rgba(15,23,42,.08)] hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(13,42,110,.14)] transition-all">
              <div className="w-10 h-10 rounded-[11px] bg-brand-50 text-brand-600 grid place-items-center flex-shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d={f.icon}/></svg>
              </div>
              <div>
                <strong className="block text-[13px] text-slate-900">{f.t}</strong>
                <span className="text-xs text-slate-500">{f.s}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Feature grid (illustrative cards) ──────────────────── */}
      <section className="max-w-[1200px] mx-auto px-[4%] py-16 sm:py-20">
        <div className="text-center mb-10">
          <span className="inline-block text-[11px] font-bold tracking-[.09em] uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-3">Features</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-slate-900">
            Everything you need to get paid
          </h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">Powerful tools designed to streamline your invoicing and improve cash flow.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[
            { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Auto Reminders', desc: 'Never chase a payment again with smart automated reminders that go out on schedule.' },
            { icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8', title: 'Smart Invoicing', desc: 'Create professional invoices in seconds with templates and automatic calculations.' },
            { icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', title: 'Real-time Tracking', desc: 'Track status, history, and overdue accounts live from one dashboard.' },
            { icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9', title: 'Global Payments', desc: 'Accept Stripe, Paynow, EcoCash, and bank transfers from anywhere.' },
            { icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4', title: 'PDF Export', desc: 'Download and share professional PDF invoices anywhere, anytime.' },
            { icon: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M13 7a4 4 0 11-8 0 4 4 0 018 0z', title: 'Customer Portal', desc: 'Let clients view and pay invoices from a branded self-service portal.' },
            { icon: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', title: 'API Access', desc: 'Integrate InvoiceChaser into your own apps with a simple, billed-per-use API.' },
            { icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4', title: 'Debit & Credit Notes', desc: 'Issue debit and credit notes for adjustments and refunds in a few clicks.' },
          ].map((card, i) => (
            <div key={i} className="bg-white border border-[#e6ebf2] rounded-[16px] p-6 sm:p-7 flex flex-col hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(13,42,110,.14)] hover:border-[#d3e0f5] transition-all">
              <div className="w-12 h-12 rounded-[13px] bg-brand-50 border border-[#e6ebf2] text-brand-600 grid place-items-center mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><path d={card.icon}/></svg>
              </div>
              <h3 className="font-display font-bold text-slate-900 text-[15px] mb-1.5">{card.title}</h3>
              <p className="text-slate-500 text-[13px] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────── */}
      <section id="how-it-works" className="bg-white border-y border-[#e6ebf2]">
        <div className="max-w-[1200px] mx-auto px-[4%] py-16 sm:py-20">
          <div className="text-center mb-12">
            <span className="inline-block text-[11px] font-bold tracking-[.09em] uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-3">How It Works</span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-slate-900">From invoice to payment in three steps</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              ['1', 'Create Invoice', 'Generate professional invoices in seconds with customizable templates and automatic calculations.'],
              ['2', 'Set Reminders', 'Configure automatic reminders at the perfect intervals — we handle the chasing.'],
              ['3', 'Get Paid', 'Accept payments via Stripe, Paynow, EcoCash, or bank transfer. Money lands faster.'],
            ].map(([n, t, d]) => (
              <div key={n} className="text-center">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 text-white font-display font-bold text-xl grid place-items-center mb-5 shadow-[0_8px_20px_rgba(29,91,240,.3)]">{n}</div>
                <h3 className="font-semibold text-slate-900 mb-2 text-base sm:text-lg">{t}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Deep features ──────────────────────────────────────── */}
      <section id="features" className="max-w-[1200px] mx-auto px-[4%] py-16 sm:py-20">
        <div className="text-center mb-12">
          <span className="inline-block text-[11px] font-bold tracking-[.09em] uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-3">Platform</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-slate-900">Built for serious businesses</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">Powerful features designed to streamline your invoicing workflow and improve cash flow.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            ['Automated Reminders', 'Set it and forget it. Automatic email reminders at the perfect time to maximize payment collection.'],
            ['Smart Invoicing', 'Create professional invoices in seconds with customizable templates and automatic calculations.'],
            ['Multiple Payments', 'Accept payments via Stripe, Paynow, and more. Global reach with local payment methods.'],
            ['BOQ/BOM Engine', 'Smart material estimation with price suggestions and location-based pricing within 150km radius.'],
            ['Quotation & Proforma', 'Generate professional quotations and proforma invoices with PDF export.'],
            ['Real-time Tracking', 'Track invoice status, payment history, and overdue accounts in real-time.'],
          ].map(([t, d]) => (
            <div key={t} className="bg-white p-6 sm:p-7 rounded-[16px] border border-[#e6ebf2] hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(13,42,110,.14)] hover:border-[#d3e0f5] transition-all">
              <div className="w-12 h-12 rounded-[13px] bg-brand-50 text-brand-600 grid place-items-center mb-4">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-6 h-6"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h3 className="font-display font-bold text-slate-900 mb-1.5 text-[15px]">{t}</h3>
              <p className="text-slate-500 text-[13px] leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ────────────────────────────────────────────── */}
      <section id="pricing" className="max-w-[1200px] mx-auto px-[4%] py-16 sm:py-20">
        <div className="text-center mb-12">
          <span className="inline-block text-[11px] font-bold tracking-[.09em] uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-3">Pricing</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-slate-900">Simple, transparent pricing</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">Choose the plan that fits your business. No hidden fees, cancel anytime.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto items-stretch">
          {/* Starter */}
          <div className="bg-white border border-[#e6ebf2] rounded-[18px] p-6 sm:p-8 flex flex-col hover:shadow-[0_18px_44px_rgba(13,42,110,.14)] transition-shadow">
            <h3 className="font-display font-semibold text-lg text-slate-900">Starter</h3>
            <div className="font-display font-bold text-4xl text-slate-900 mt-2 mb-1">$4.99<span className="text-base text-slate-400 font-normal">/mo</span></div>
            <p className="text-sm text-slate-500 mb-6">For freelancers</p>
            <ul className="text-sm text-slate-600 space-y-2.5 mb-8 flex-1">
              {['100 invoices/month','Email reminders','PDF export','Basic analytics','Customer management'].map(f => (
                <li key={f} className="flex items-center gap-2"><CheckIcon />{f}</li>
              ))}
            </ul>
            <Link to="/register?plan=starter" className="block">
              <Button variant="default" className="w-full font-semibold justify-center">Get Started</Button>
            </Link>
          </div>

          {/* Professional — featured */}
          <div className="relative bg-gradient-to-b from-brand-700 to-brand-800 border-2 border-brand-600 rounded-[18px] p-6 sm:p-8 flex flex-col text-white shadow-[0_18px_44px_rgba(13,42,110,.25)] md:-translate-y-2">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-brand-800 font-bold text-[11px] px-4 py-1.5 rounded-full tracking-wide uppercase whitespace-nowrap">Most Popular</div>
            <h3 className="font-display font-semibold text-lg">Professional</h3>
            <div className="font-display font-bold text-4xl mt-2 mb-1">$11.99<span className="text-base text-brand-200 font-normal">/mo</span></div>
            <p className="text-sm text-brand-100 mb-6">For growing businesses</p>
            <ul className="text-sm text-brand-50 space-y-2.5 mb-8 flex-1">
              {['Unlimited invoices','Full automation','BOQ/BOM Engine','API access','Advanced analytics','Priority support'].map(f => (
                <li key={f} className="flex items-center gap-2"><CheckIcon />{f}</li>
              ))}
            </ul>
            <Link to="/register?plan=professional" className="block">
              <Button variant="default" className="w-full bg-white text-brand-800 border-transparent hover:bg-white/95 font-semibold justify-center">Get Started</Button>
            </Link>
          </div>

          {/* Business */}
          <div className="bg-white border border-[#e6ebf2] rounded-[18px] p-6 sm:p-8 flex flex-col hover:shadow-[0_18px_44px_rgba(13,42,110,.14)] transition-shadow">
            <h3 className="font-display font-semibold text-lg text-slate-900">Business</h3>
            <div className="font-display font-bold text-4xl text-slate-900 mt-2 mb-1">$29.99<span className="text-base text-slate-400 font-normal">/mo</span></div>
            <p className="text-sm text-slate-500 mb-6">For teams & agencies</p>
            <ul className="text-sm text-slate-600 space-y-2.5 mb-8 flex-1">
              {['Multi-user access (5 users)','White-label invoices','Team collaboration','Custom branding','Priority support','SLA guarantee'].map(f => (
                <li key={f} className="flex items-center gap-2"><CheckIcon />{f}</li>
              ))}
            </ul>
            <Link to="/register?plan=business" className="block">
              <Button variant="default" className="w-full font-semibold justify-center">Get Started</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Enterprise + Lifetime (1 row, 2 cols) ──────────────── */}
      <section className="max-w-[1200px] mx-auto px-[4%] pb-16">
        <div className="grid md:grid-cols-2 gap-5 items-stretch">
          {/* Enterprise */}
          <div className="bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 rounded-[22px] p-8 text-white flex flex-col shadow-[0_18px_44px_rgba(13,42,110,.2)] relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(circle at 85% 20%, rgba(255,255,255,.16), transparent 45%)' }} />
            <div className="relative flex flex-col h-full">
              <span className="inline-block self-start px-3 py-1 bg-white/15 border border-white/20 text-white rounded-full text-[11px] font-bold tracking-wide uppercase mb-4">Custom Solution</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl mb-3 tracking-[-0.02em]">Enterprise</h2>
              <p className="text-[#cfe0ff] text-sm mb-4 leading-relaxed flex-1">Tailored for large organizations that need a custom-fit solution — dedicated support, custom SLAs and flexible integrations built around how your business works.</p>
              <ul className="text-sm text-white space-y-2 mb-6">
                {['Dedicated account manager','Custom SLA & integrations','Unlimited team users'].map(f => (
                  <li key={f} className="flex items-center gap-2"><CheckIcon />{f}</li>
                ))}
              </ul>
              <div>
                <div className="font-display font-bold text-xl mb-3">Custom pricing</div>
                <p className="text-sm text-[#b9cdf5] mb-4">Talk to us about your needs</p>
                <Link to="/register?plan=enterprise" className="block">
                  <Button variant="default" className="w-full bg-white text-brand-800 border-transparent hover:bg-white/95 font-semibold justify-center">Contact Us</Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Lifetime */}
          <div className="bg-white rounded-[22px] border-2 border-brand-600 p-8 flex flex-col md:flex-row md:items-center gap-6 shadow-[0_18px_44px_rgba(13,42,110,.12)]">
            <div className="flex-1">
              <span className="inline-block self-start px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-[11px] font-bold tracking-wide uppercase mb-4">Once-off Payment</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-3 tracking-[-0.02em]">Lifetime Plan</h2>
              <p className="text-slate-500 text-sm mb-4 leading-relaxed">Pay once, use InvoiceChaser forever. Unlimited usage every month under a fair usage policy — no subscriptions, no recurring fees.</p>
              <ul className="text-sm text-slate-600 space-y-2">
                {['Everything in Professional','Unlimited monthly usage (Fair Usage Policy applies)','All future updates included, forever'].map(f => (
                  <li key={f} className="flex items-center gap-2"><CheckIcon />{f}</li>
                ))}
              </ul>
            </div>
            <div className="md:w-52 md:text-right flex-shrink-0">
              <div className="font-display font-bold text-4xl text-slate-900 mb-1">$89<span className="text-base text-slate-400 font-normal"> once</span></div>
              <p className="text-sm text-slate-500 mb-4">Then free, forever</p>
              <Link to="/register?plan=lifetime" className="block">
                <Button variant="primary" className="w-full font-semibold justify-center">Get Lifetime Access</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────── */}
      <section className="max-w-[1200px] mx-auto px-[4%] py-16 sm:py-20">
        <div className="text-center mb-12">
          <span className="inline-block text-[11px] font-bold tracking-[.09em] uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-3">Testimonials</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-slate-900">Loved by businesses worldwide</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">See what our customers have to say about InvoiceChaser.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            ['SM', 'Sarah Mitchell', 'CEO, TechStart Inc', 'InvoiceChaser has transformed how we handle payments. Our overdue rate dropped by 60% in the first month.'],
            ['JC', 'James Chen', 'Freelance Designer', 'The automated reminders are a game-changer. I used to spend hours chasing payments. Now it happens automatically.'],
            ['EK', 'Emily Kim', 'Founder, Creative Studio', 'Simple, elegant, and effective. InvoiceChaser does exactly what it promises. Best investment for our business.'],
          ].map(([ini, name, role, quote]) => (
            <div key={name} className="bg-white border border-[#e6ebf2] rounded-[14px] p-6 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(13,42,110,.14)] transition-all">
              <div className="flex items-center gap-1 mb-4">{[...Array(5)].map((_, i) => <StarIcon key={i} />)}</div>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">"{quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-400 text-white flex items-center justify-center font-bold text-sm">{ini}</div>
                <div>
                  <div className="font-semibold text-slate-900 text-sm">{name}</div>
                  <div className="text-xs text-slate-500">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────── */}
      <section id="faq" className="max-w-[1200px] mx-auto px-[4%] py-16 sm:py-20">
        <div className="text-center mb-12">
          <span className="inline-block text-[11px] font-bold tracking-[.09em] uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-3">FAQ</span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] text-slate-900">Frequently Asked Questions</h2>
          <p className="text-slate-500 text-sm mt-2 max-w-xl mx-auto">Got questions? We've got answers.</p>
        </div>
        <div className="max-w-3xl mx-auto space-y-3">
          {[
            ['How does the free trial work?', 'Start with a 14-day free trial. No credit card required. Cancel anytime during the trial.'],
            ['Can I switch plans later?', 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.'],
            ['What payment methods do you accept?', 'We accept Stripe, Paynow (for Zimbabwe), and major credit cards. All payments are secure.'],
            ['Is my data secure?', 'Absolutely. We use industry-standard encryption and security measures. Your data is stored securely on Supabase.'],
          ].map(([q, a]) => (
            <div key={q} className="bg-white border border-[#e6ebf2] rounded-[14px] p-5 sm:p-6">
              <h3 className="font-semibold text-slate-900 mb-1.5 text-sm sm:text-[15px]">{q}</h3>
              <p className="text-slate-500 text-[13px] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="max-w-[1200px] mx-auto px-[4%] pb-20">
        <div className="relative bg-gradient-to-r from-brand-800 via-brand-600 to-brand-500 rounded-[22px] px-8 py-16 sm:py-20 text-center text-white shadow-[0_18px_44px_rgba(13,42,110,.25)] overflow-hidden">
          <div className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle at 85% 20%, rgba(255,255,255,.16), transparent 45%), radial-gradient(circle at 10% 90%, rgba(255,255,255,.09), transparent 40%)' }} />
          <div className="relative">
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] mb-4">Ready to get paid faster?</h2>
            <p className="text-[#cfe0ff] text-sm sm:text-base mb-8 max-w-xl mx-auto">
              Join 500+ businesses already using InvoiceChaser to automate their invoicing and get paid on time.
            </p>
            <Link to="/register" className="inline-block w-full sm:w-auto">
              <Button variant="default" size="lg" className="w-full sm:w-auto bg-white text-brand-800 border-transparent hover:bg-white/95 font-semibold justify-center">
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-brand-900 text-[#9db4e8] pt-14">
        <div className="max-w-[1200px] mx-auto px-[4%] grid grid-cols-2 md:grid-cols-4 gap-8 pb-10">
          <div className="col-span-2 md:col-span-1">
            <Logo dark />
            <p className="text-[13px] leading-relaxed mt-4 mb-5 max-w-[260px]">Automated invoice chasing and payment collection for modern businesses.</p>
          </div>
          {[
            ['Product', ['Features', 'Pricing', 'API Access', 'Integrations']],
            ['Company', ['About', 'Contact', 'Request Demo', 'Terms']],
            ['Resources', ['Documentation', 'Help Center', 'Status', 'Privacy']],
          ].map(([h, links]) => (
            <div key={h}>
              <h4 className="text-white font-display font-semibold text-sm mb-4">{h}</h4>
              <div className="flex flex-col">
                {links.map(l => (
                  <a key={l} href={l === 'Pricing' ? '#pricing' : l === 'Features' ? '#features' : '#'}
                    className="text-[13px] py-1 transition-all hover:text-white hover:pl-1">{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-[4%] py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
            <span>© 2026 InvoiceChaser. All rights reserved.</span>
            <div className="flex gap-5">
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <Link to="/request-demo" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* float keyframes */}
      <style>{`@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-11px); } }`}</style>
    </div>
  )
}
