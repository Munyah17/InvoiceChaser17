import { useState, useEffect } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { formatCurrency } from '../utils/currency'

export default function PayInvoicePage() {
  const { invoiceNumber } = useParams()
  const [searchParams] = useSearchParams()
  const paidRedirect = searchParams.get('paid') === '1'

  const [invoice, setInvoice] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [payingWith, setPayingWith] = useState(null)

  const gatewayParam = searchParams.get('gateway')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/invoices?invoice_number=${encodeURIComponent(invoiceNumber)}`)
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Invoice not found')
        setInvoice(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [invoiceNumber])

  // A reminder email's link carries ?gateway=stripe|paynow so each of the
  // two links jumps straight into that provider's checkout.
  useEffect(() => {
    if (invoice && invoice.status !== 'paid' && ['stripe', 'paynow'].includes(gatewayParam)) {
      handlePay(gatewayParam)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [invoice])

  const handlePay = async (gateway) => {
    setPayingWith(gateway)
    try {
      const res = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoice_number: invoiceNumber, gateway }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Could not start payment')
      window.location.href = data.url
    } catch (err) {
      setError(err.message)
      setPayingWith(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#e6ebf2] rounded-[18px] p-6 sm:p-8 shadow-[0_6px_20px_rgba(15,23,42,.08)]">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(29,91,240,.3)]">
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <span className="font-display font-bold text-slate-900 text-sm tracking-tight">Invoice<em className="not-italic text-brand-600">Chaser</em></span>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-10">
            <div className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-6">
            <p className="text-sm font-medium text-red-600 mb-2">{error}</p>
            <p className="text-xs text-slate-500">Double-check the payment link, or contact whoever sent it to you.</p>
          </div>
        )}

        {!loading && !error && invoice && paidRedirect && (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-emerald-600 fill-none stroke-2"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h1 className="font-semibold text-lg text-slate-900 mb-1">Payment received</h1>
            <p className="text-sm text-slate-500">Thank you — invoice {invoice.invoice_number} is settled with {invoice.creditor_name}.</p>
          </div>
        )}

        {!loading && !error && invoice && !paidRedirect && (
          <>
            {invoice.status === 'paid' ? (
              <div className="text-center py-6">
                <h1 className="font-semibold text-lg text-slate-900 mb-1">Already paid</h1>
                <p className="text-sm text-slate-500">Invoice {invoice.invoice_number} has already been settled. No further action needed.</p>
              </div>
            ) : (
              <>
                <h1 className="font-display font-bold text-lg text-slate-900 mb-1">Invoice {invoice.invoice_number}</h1>
                <p className="text-xs text-slate-500 mb-5">From {invoice.creditor_name}{invoice.description ? ` — ${invoice.description}` : ''}</p>

                <div className="bg-brand-50 border border-brand-100 rounded-[14px] p-4 mb-5 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Invoice amount</span>
                    <span className="text-slate-900 font-medium">{formatCurrency(invoice.amount, invoice.currency)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Card/payment processing fee ({(invoice.fee_rate * 100).toFixed(1)}%)</span>
                    <span className="text-slate-900 font-medium">{formatCurrency(invoice.fee, invoice.currency)}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-brand-100">
                    <span className="font-semibold text-slate-900">Total due</span>
                    <span className="font-semibold text-slate-900">{formatCurrency(invoice.total, invoice.currency)}</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    onClick={() => handlePay('stripe')}
                    disabled={!!payingWith}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-[#635bff] text-white hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {payingWith === 'stripe' ? 'Redirecting…' : 'Pay via Card (Stripe)'}
                  </button>
                  <button
                    onClick={() => handlePay('paynow')}
                    disabled={!!payingWith}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-[#00a651] text-white hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {payingWith === 'paynow' ? 'Redirecting…' : 'Pay via Paynow (EcoCash / Bank)'}
                  </button>
                </div>
                <p className="text-[11px] text-slate-400 text-center mt-4">
                  You'll be redirected to your chosen payment provider's secure checkout. InvoiceChaser never sees your card or PIN.
                </p>
              </>
            )}
          </>
        )}

        <div className="text-center mt-6">
          <Link to="/" className="text-[11px] text-slate-400 hover:text-brand-700 transition-colors">Powered by InvoiceChaser</Link>
        </div>
      </div>
    </div>
  )
}
