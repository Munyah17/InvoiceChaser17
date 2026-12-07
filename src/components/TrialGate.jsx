import { Link } from 'react-router-dom'
import { signOut } from '../lib/supabase'
import { useStore } from '../store/useStore'

const UPGRADES = [
  { id: 'starter', name: 'Starter', price: '$4.99', period: '/mo', note: 'For freelancers' },
  { id: 'professional', name: 'Professional', price: '$11.99', period: '/mo', note: 'Most popular', featured: true },
  { id: 'business', name: 'Business', price: '$29.99', period: '/mo', note: 'For teams' },
  { id: 'lifetime', name: 'Lifetime', price: '$89', period: ' once', note: 'Pay once, forever' },
]

export default function TrialGate() {
  const { logout } = useStore()

  const handleLogout = async () => {
    await signOut()
    logout()
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center mx-auto mb-5 shadow-[0_8px_20px_rgba(29,91,240,.3)]">
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-3">
            Your free month has ended
          </h1>
          <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
            Thanks for trying InvoiceChaser — your invoices, customers and settings are safe.
            Upgrade to a paid plan to keep everything running without interruption.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {UPGRADES.map((p) => (
            <Link
              key={p.id}
              to={`/checkout?plan=${p.id}`}
              className={`relative rounded-2xl border-2 p-5 text-center transition-all hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(13,42,110,.15)] ${
                p.featured
                  ? 'border-brand-600 bg-gradient-to-b from-brand-700 to-brand-800 text-white shadow-[0_14px_34px_rgba(13,42,110,.25)]'
                  : 'border-[#e6ebf2] bg-white hover:border-brand-400'
              }`}
            >
              {p.featured && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-white text-brand-800 text-[9px] font-bold px-2.5 py-0.5 rounded-full tracking-wide uppercase whitespace-nowrap">
                  Popular
                </span>
              )}
              <div className={`text-[11px] font-medium mb-1 ${p.featured ? 'text-brand-200' : 'text-slate-400'}`}>{p.note}</div>
              <div className={`font-display font-bold text-lg ${p.featured ? 'text-white' : 'text-slate-900'}`}>{p.name}</div>
              <div className={`font-display font-bold text-xl mt-1 ${p.featured ? 'text-white' : 'text-slate-900'}`}>
                {p.price}<span className={`text-xs font-normal ${p.featured ? 'text-brand-200' : 'text-slate-400'}`}>{p.period}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/pricing" className="text-sm font-medium text-brand-600 hover:text-brand-800 hover:underline">
            Compare all plans
          </Link>
          <span className="hidden sm:inline text-slate-300">·</span>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  )
}
