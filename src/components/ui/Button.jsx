import { cn } from '../../lib/utils'

const variants = {
  default: 'bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] hover:text-[rgb(var(--text))]',
  primary: 'bg-[rgb(var(--text))] text-[rgb(var(--bg))] border border-[rgb(var(--text))] hover:opacity-85',
  danger: 'bg-red-950/50 border border-red-900/50 text-red-400 hover:bg-red-900/30',
  ghost: 'border-0 text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))]',
  outline: 'bg-transparent border border-[rgb(var(--border2))] text-[rgb(var(--text2))] hover:border-[rgb(var(--text3))] hover:text-[rgb(var(--text))]',
}
const sizes = {
  sm: 'px-3 py-1.5 text-xs rounded-md gap-1.5',
  md: 'px-3 py-2 text-xs rounded-lg gap-2',
  lg: 'px-4 py-2.5 text-sm rounded-lg gap-2',
  icon: 'p-2 rounded-lg',
}

export default function Button({ children, variant='default', size='md', className, onClick, disabled, type='button', fullWidth }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer select-none',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        variants[variant], sizes[size],
        fullWidth && 'w-full',
        className
      )}
    >
      {children}
    </button>
  )
}
