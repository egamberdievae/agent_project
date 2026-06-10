import { cn } from '../../lib/utils'

export function Skeleton({ className }) {
  return (
    <div className={cn(
      'animate-pulse rounded-lg bg-[rgb(var(--bg3))]',
      className
    )} />
  )
}

export function TableSkeleton({ rows = 5, cols = 5 }) {
  return (
    <div className="space-y-0">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-[rgb(var(--border))]">
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} className={`h-3 ${j === 0 ? 'w-36' : j === cols-1 ? 'w-16' : 'w-24'}`} />
          ))}
        </div>
      ))}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4 space-y-3">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-3 w-32" />
    </div>
  )
}

export function ProductSkeleton() {
  return (
    <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl overflow-hidden">
      <Skeleton className="h-20 rounded-none" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-1.5 w-full" />
      </div>
    </div>
  )
}
