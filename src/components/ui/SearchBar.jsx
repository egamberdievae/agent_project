import { Search } from 'lucide-react'
import { cn } from '../../lib/utils'

export default function SearchBar({ placeholder, value, onChange, className }) {
  return (
    <div className={cn('flex items-center gap-2 bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl px-3 py-2', className)}>
      <Search size={14} className="text-[rgb(var(--text3))] flex-shrink-0" />
      <input
        value={value}
        onChange={e => onChange?.(e.target.value)}
        placeholder={placeholder || 'Qidirish...'}
        className="bg-transparent outline-none text-sm text-[rgb(var(--text))] flex-1 placeholder:text-[rgb(var(--text3))]"
      />
    </div>
  )
}
