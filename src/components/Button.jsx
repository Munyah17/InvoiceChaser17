export default function Button({ variant = 'default', size = 'default', loading = false, disabled, children, className = '', ...props }) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium cursor-pointer border transition-all duration-200 font-sans active:scale-[0.98] rounded-[11px] disabled:opacity-60 disabled:pointer-events-none disabled:active:scale-100'

  const variants = {
    default: 'bg-white border-[#e6ebf2] text-slate-900 hover:bg-[#f8fafc] hover:border-[#d3e0f5] shadow-[0_1px_4px_rgba(15,23,42,.05)]',
    primary: 'bg-gradient-to-r from-[#1440a0] to-[#1d5bf0] border-transparent text-white hover:opacity-95 hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(13,42,110,.25)]',
    danger: 'bg-red-500 border-red-500 text-white hover:bg-red-600',
    ghost: 'bg-transparent border-transparent text-slate-600 hover:bg-brand-50 hover:text-brand-700',
  }

  const sizes = {
    default: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
    sm: 'px-3 py-1.5 text-xs',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg viewBox="0 0 24 24" className="w-4 h-4 animate-spin-fast flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M21 12a9 9 0 11-6.2-8.56" />
        </svg>
      )}
      {children}
    </button>
  )
}
