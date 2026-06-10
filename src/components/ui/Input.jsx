import { cn } from '../../lib/utils'

export default function Input({ label, required, error, className, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-[rgb(var(--text2))]">
          {required && <span className="text-red-400 mr-1">*</span>}{label}
        </label>
      )}
      <input
        className={cn(
          'bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg px-3 py-2 text-sm',
          'text-[rgb(var(--text))] outline-none transition-colors w-full',
          'focus:border-[rgb(var(--text3))] placeholder:text-[rgb(var(--text3))]',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}

export function Select({ label, required, children, className, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-[rgb(var(--text2))]">
          {required && <span className="text-red-400 mr-1">*</span>}{label}
        </label>
      )}
      <select
        className={cn(
          'bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg px-3 py-2 text-sm',
          'text-[rgb(var(--text))] outline-none transition-colors w-full cursor-pointer',
          'focus:border-[rgb(var(--text3))]',
          className
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  )
}

export function Textarea({ label, required, className, ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-[rgb(var(--text2))]">
          {required && <span className="text-red-400 mr-1">*</span>}{label}
        </label>
      )}
      <textarea
        className={cn(
          'bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg px-3 py-2 text-sm',
          'text-[rgb(var(--text))] outline-none transition-colors w-full resize-none',
          'focus:border-[rgb(var(--text3))] placeholder:text-[rgb(var(--text3))]',
          className
        )}
        {...props}
      />
    </div>
  )
}
