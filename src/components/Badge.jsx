export default function Badge({ status }) {
  const styles = {
    paid: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    pending: 'bg-amber-50 text-amber-700 border border-amber-200',
    overdue: 'bg-red-50 text-red-700 border border-red-200',
    draft: 'bg-slate-50 text-slate-400 border border-slate-200',
    cancelled: 'bg-slate-50 text-slate-400 border border-slate-200',
  }
  const labels = {
    paid: 'Paid',
    pending: 'Pending',
    overdue: 'Overdue',
    draft: 'Draft',
    cancelled: 'Cancelled',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase ${styles[status] || styles.pending}`}>
      {labels[status] || status}
    </span>
  )
}
