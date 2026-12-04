export default function Select({ label, className = '', children, ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      <select
        className="px-4 py-2.5 text-sm border border-[#e6ebf2] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all cursor-pointer bg-white text-slate-900"
        {...props}
      >
        {children}
      </select>
    </div>
  )
}
