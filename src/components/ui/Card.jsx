import { cn } from '../../lib/utils'

export default function Card({ children, className, onClick }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4',
        'transition-colors duration-150',
        onClick && 'cursor-pointer hover:border-[rgb(var(--border2))]',
        className
      )}
    >
      {children}
    </div>
  )
}

export function CardHeader({ title, action, children }) {
  return (
    <div className="flex items-center justify-between mb-4">
      {title && <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">{title}</div>}
      {action && <div className="text-xs text-[rgb(var(--text3))] cursor-pointer hover:text-[rgb(var(--text2))]">{action}</div>}
      {children}
    </div>
  )
}

export function StatCard({ icon, label, value, diff, diffType='up', className }) {
  const diffColor = { up:'text-emerald-400', down:'text-red-400', warn:'text-amber-400' }
  return (
    <div className={cn('bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4 hover:border-[rgb(var(--border2))] transition-colors', className)}>
      {icon && <div className="w-8 h-8 rounded-lg bg-[rgb(var(--bg3))] flex items-center justify-center mb-3">{icon}</div>}
      <div className="text-xs text-[rgb(var(--text3))] mb-1">{label}</div>
      <div className="text-2xl font-medium font-mono text-[rgb(var(--text))]">{value}</div>
      {diff && <div className={cn('text-xs mt-1', diffColor[diffType])}>{diff}</div>}
    </div>
  )
}
