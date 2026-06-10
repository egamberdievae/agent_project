import { cn } from '../../lib/utils'

export default function Toggle({ checked, onChange, label }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[rgb(var(--border))] last:border-0">
      {label && <span className="text-sm text-[rgb(var(--text2))]">{label}</span>}
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          'relative w-9 h-5 rounded-full border transition-all duration-200',
          checked ? 'bg-emerald-600 border-emerald-600' : 'bg-[rgb(var(--bg4))] border-[rgb(var(--border))]'
        )}
      >
        <div className={cn(
          'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200',
          checked && 'translate-x-4'
        )} />
      </button>
    </div>
  )
}
