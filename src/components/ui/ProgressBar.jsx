import { cn } from '../../lib/utils'

export default function ProgressBar({ value, max=100, color='bg-[rgb(var(--text))]', className }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div className={cn('h-1.5 bg-[rgb(var(--bg4))] rounded-full overflow-hidden', className)}>
      <div className={cn('h-full rounded-full transition-all duration-500', color)} style={{ width: pct + '%' }} />
    </div>
  )
}
