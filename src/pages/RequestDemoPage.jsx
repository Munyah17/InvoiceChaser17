import { useState } from 'react'
import { Link } from 'react-router-dom'

const INTEREST_OPTIONS = [
  'Invoicing & Reminders',
  'Quotations & Proforma',
  'BOQ / BOM Estimating',
  'Accounting & Reports',
  'Inventory & Procurement',
  'Payroll & HR',
  'Tax Compliance / Fiscalisation',
]

const BUSINESS_TYPES = ['Sole Trader', 'SME', 'Agency / Consultancy', 'Contractor / Construction', 'Retail', 'Other']
const COMPANY_SIZES = ['Just me', '2-10', '11-50', '51-200', '200+']

export default function RequestDemoPage() {
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', company_name: '',
    business_type: '', company_size: '', interests: [], message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const toggleInterest = (label) => {
    setForm(f => ({
      ...f,
      interests: f.interests.includes(label) ? f.interests.filter(i => i !== label) : [...f.interests, label],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.full_name || !form.email) {
      setError('Please fill in your name and email.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/request-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Could not submit request')
      setSubmitted(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4">
      <div className="max-w-xl mx-auto">
        <Link to="/" className="flex items-center gap-2.5 mb-8 w-fit">
          <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(29,91,240,.3)]">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
          </div>
          <span className="font-display font-bold text-slate-900 text-sm tracking-tight">Invoice<em className="not-italic text-brand-600">Chaser</em></span>
        </Link>

        {submitted ? (
          <div className="bg-white border border-[#e6ebf2] rounded-[18px] p-8 text-center shadow-[0_6px_20px_rgba(15,23,42,.08)]">
            <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-emerald-600 fill-none stroke-2"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h1 className="font-display font-bold text-xl text-slate-900 mb-2">Request received</h1>
            <p className="text-sm text-slate-500">Our team will review what you need and get back to you shortly with the right setup for your business.</p>
          </div>
        ) : (
          <>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 mb-2 tracking-tight">Request a demo</h1>
            <p className="text-sm text-slate-500 mb-8">Tell us about your business and what you need — we'll review it and set you up with the right tools.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="bg-white border border-[#e6ebf2] rounded-[14px] p-5 space-y-3">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">About you</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input className="px-3 py-2 text-sm border border-[#e6ebf2] rounded-[10px] bg-white text-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500" placeholder="Full name *" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} required />
                  <input type="email" className="px-3 py-2 text-sm border border-[#e6ebf2] rounded-[10px] bg-white text-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500" placeholder="Email *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
                  <input className="px-3 py-2 text-sm border border-[#e6ebf2] rounded-[10px] bg-white text-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 sm:col-span-2" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>

              <div className="bg-white border border-[#e6ebf2] rounded-[14px] p-5 space-y-3">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Your business</div>
                <input className="w-full px-3 py-2 text-sm border border-[#e6ebf2] rounded-[10px] bg-white text-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500" placeholder="Company name" value={form.company_name} onChange={e => setForm({ ...form, company_name: e.target.value })} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select className="px-3 py-2 text-sm border border-[#e6ebf2] rounded-[10px] bg-white text-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500" value={form.business_type} onChange={e => setForm({ ...form, business_type: e.target.value })}>
                    <option value="">Business type…</option>
                    {BUSINESS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <select className="px-3 py-2 text-sm border border-[#e6ebf2] rounded-[10px] bg-white text-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500" value={form.company_size} onChange={e => setForm({ ...form, company_size: e.target.value })}>
                    <option value="">Company size…</option>
                    {COMPANY_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="bg-white border border-[#e6ebf2] rounded-[14px] p-5 space-y-3">
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">What are you interested in?</div>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map(label => (
                    <button
                      type="button"
                      key={label}
                      onClick={() => toggleInterest(label)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        form.interests.includes(label)
                          ? 'bg-gradient-to-r from-brand-700 to-brand-600 text-white border-brand-600'
                          : 'bg-white text-slate-600 border-[#e6ebf2] hover:border-brand-400 hover:text-brand-700'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <textarea className="w-full px-3 py-2 text-sm border border-[#e6ebf2] rounded-[10px] bg-white text-slate-900 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 resize-none" rows={3} placeholder="Anything else we should know?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <button type="submit" disabled={loading} className="w-full px-4 py-3 rounded-[11px] text-sm font-semibold bg-gradient-to-r from-brand-700 to-brand-600 text-white hover:opacity-95 transition-opacity disabled:opacity-60 shadow-[0_8px_20px_rgba(13,42,110,.25)]">
                {loading ? 'Submitting…' : 'Submit request'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
