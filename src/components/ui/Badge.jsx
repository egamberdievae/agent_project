import { cn } from '../../lib/utils'

const variants = {
  red: 'bg-red-950/50 text-red-400 border-red-900/50',
  amber: 'bg-amber-950/50 text-amber-400 border-amber-900/50',
  green: 'bg-emerald-950/50 text-emerald-400 border-emerald-900/50',
  blue: 'bg-blue-950/50 text-blue-400 border-blue-900/50',
  gray: 'bg-[rgb(var(--bg3))] text-[rgb(var(--text2))] border-[rgb(var(--border))]',
}

export default function Badge({ children, variant='gray', className }) {
  return (
    <span className={cn('inline-flex items-center font-mono text-[10px] px-1.5 py-0.5 rounded border font-medium', variants[variant], className)}>
      {children}
    </span>
  )
}
