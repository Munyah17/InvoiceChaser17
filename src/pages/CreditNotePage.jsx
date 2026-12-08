import { useState } from 'react'
import jsPDF from 'jspdf'
import { formatDate } from '../utils/dateFormat'
import { useStore } from '../store/useStore'
import { drawHeader, drawParty, drawMetaList, drawItemsTable, drawTotals, drawNotes, drawFooter } from '../utils/pdfTemplate'

export default function CreditNotePage() {
  const { settings, user } = useStore()
  const [client, setClient] = useState({ name: '', email: '' })
  const [noteNum, setNoteNum] = useState(`CN-${Date.now().toString().slice(-6)}`)
  const [originalInvoice, setOriginalInvoice] = useState('')
  const [reason, setReason] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')

  const exportPDF = () => {
    const doc = new jsPDF()
    const fmt = (n) => `$${Number(n || 0).toFixed(2)}`

    const contentY = drawHeader(doc, {
      title: 'Credit Note',
      docNumber: noteNum,
      companyName: settings.company_name || 'Your Company',
      companyLines: [settings.email || user?.email],
    })

    drawParty(doc, contentY, {
      label: 'Issued To',
      name: client.name || 'Customer',
      lines: [client.email].filter(Boolean),
    })

    drawMetaList(doc, contentY, [
      ['Date', date || formatDate(new Date())],
      ['Original Invoice', originalInvoice],
    ])

    const tableEnd = drawItemsTable(doc, contentY + 24, {
      head: ['Reason', 'Amount'],
      body: [[reason || 'Credit adjustment', fmt(amount)]],
      columnStyles: {
        0: { cellWidth: 130 },
        1: { cellWidth: 52, halign: 'right' },
      },
    })

    drawTotals(doc, tableEnd, [
      { label: 'Total Credit', value: fmt(amount), total: true },
    ])

    drawNotes(doc, tableEnd, [
      { heading: 'Notes', body: 'This credit note can be applied against future invoices.' },
    ])

    drawFooter(doc)
    doc.save(`CreditNote_${noteNum}.pdf`)
  }

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h1 className="font-semibold text-lg text-neutral-900 dark:text-white">Credit Note</h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">Issue refunds or adjustments to customers</p>
        </div>
        <button onClick={exportPDF} className="px-3 py-1.5 bg-gradient-to-r from-brand-700 to-brand-600 text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">Export PDF</button>
      </div>

      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 space-y-4 max-w-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Note #</label>
            <input className="w-full mt-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-700 rounded-lg bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white outline-none" value={noteNum} onChange={e => setNoteNum(e.target.value)} />
          </div>
          <div>
            <label className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Date</label>
            <input type="date" className="w-full mt-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-700 rounded-lg bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white outline-none" value={date} onChange={e => setDate(e.target.value)} />
          </div>
        </div>
        <div>
          <label className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Customer Name</label>
          <input className="w-full mt-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-700 rounded-lg bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white outline-none" value={client.name} onChange={e => setClient({...client, name: e.target.value})} />
        </div>
        <div>
          <label className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Customer Email</label>
          <input type="email" className="w-full mt-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-700 rounded-lg bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white outline-none" value={client.email} onChange={e => setClient({...client, email: e.target.value})} />
        </div>
        <div>
          <label className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Original Invoice #</label>
          <input className="w-full mt-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-700 rounded-lg bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white outline-none" value={originalInvoice} onChange={e => setOriginalInvoice(e.target.value)} />
        </div>
        <div>
          <label className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Reason</label>
          <input className="w-full mt-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-700 rounded-lg bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white outline-none" value={reason} onChange={e => setReason(e.target.value)} placeholder="e.g., Overpayment, Goods returned, Discount applied" />
        </div>
        <div>
          <label className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Amount (USD)</label>
          <input type="number" className="w-full mt-1 px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-700 rounded-lg bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-white outline-none" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00" />
        </div>
        <div className="border-t border-neutral-100 dark:border-neutral-800 pt-3 flex justify-end">
          <div className="text-right">
            <div className="text-[10px] text-neutral-500 dark:text-neutral-400">Total Credit</div>
            <div className="text-xl font-semibold text-neutral-900 dark:text-white">${parseFloat(amount || 0).toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
