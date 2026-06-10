import { useTheme } from '../context'
import { IconSun, IconMoon, IconTrendingUp } from '@tabler/icons-react'

export function ThemeToggle({ className = '' }) {
  const { dark, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all
        bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-600
        text-gray-500 dark:text-dark-400 hover:text-gray-900 dark:hover:text-dark-50
        hover:bg-gray-200 dark:hover:bg-dark-700 ${className}`}
    >
      {dark ? <IconSun size={16} /> : <IconMoon size={16} />}
    </button>
  )
}

export function Logo({ size = 'md' }) {
  const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' }
  const markSizes = { sm: 'w-6 h-6', md: 'w-7 h-7', lg: 'w-9 h-9' }
  return (
    <div className="flex items-center gap-2">
      <div className={`${markSizes[size]} bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center flex-shrink-0`}>
        <IconTrendingUp size={size === 'lg' ? 20 : 16} className="text-white dark:text-gray-900" />
      </div>
      <span className={`font-medium ${sizes[size]} text-gray-900 dark:text-dark-50 tracking-tight`}>
        Sale<span className="text-gray-400 dark:text-dark-500">Track</span>
      </span>
    </div>
  )
}

export function Badge({ variant = 'gray', children, className = '' }) {
  const variants = {
    green: 'badge-green',
    red: 'badge-red',
    amber: 'badge-amber',
    blue: 'badge-blue',
    gray: 'badge-gray',
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

export function Avatar({ initials, size = 'sm', className = '' }) {
  const sizes = { xs: 'w-6 h-6 text-[9px]', sm: 'w-8 h-8 text-[10px]', md: 'w-9 h-9 text-xs', lg: 'w-10 h-10 text-sm' }
  return (
    <div className={`${sizes[size]} rounded-full bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 flex items-center justify-center font-medium text-gray-600 dark:text-dark-300 flex-shrink-0 ${className}`}>
      {initials}
    </div>
  )
}

export function StatusDot({ status }) {
  const colors = { online: 'bg-green-500', away: 'bg-amber-500', offline: 'bg-gray-400' }
  return <span className={`w-2 h-2 rounded-full flex-shrink-0 ${colors[status] || 'bg-gray-400'}`} />
}

export function ProgressBar({ value, color = 'default', className = '' }) {
  const colors = {
    default: 'bg-gray-900 dark:bg-white',
    green: 'bg-green-500',
    red: 'bg-red-500',
    amber: 'bg-amber-500',
  }
  return (
    <div className={`h-1 bg-gray-100 dark:bg-dark-700 rounded-full overflow-hidden ${className}`}>
      <div className={`h-1 rounded-full transition-all duration-500 ${colors[color]}`} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  )
}

export function Toggle({ checked, onChange }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 cursor-pointer
        ${checked ? 'bg-green-500' : 'bg-gray-200 dark:bg-dark-700'}`}
    >
      <span className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transform transition-transform duration-200
        ${checked ? 'translate-x-[18px]' : 'translate-x-[3px]'}`} />
    </button>
  )
}

export function Btn({ children, variant = 'secondary', size = 'sm', onClick, className = '', disabled = false, type = 'button' }) {
  const variants = {
    primary: 'btn-primary text-white dark:text-gray-900',
    secondary: 'btn-secondary',
    ghost: 'text-gray-500 dark:text-dark-400 hover:bg-gray-100 dark:hover:bg-dark-800 transition-all',
    danger: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800/40 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all',
  }
  const sizes = {
    xs: 'px-2 py-1 text-[11px] rounded-md',
    sm: 'px-3 py-1.5 text-xs rounded-lg',
    md: 'px-4 py-2 text-sm rounded-lg',
    lg: 'px-5 py-2.5 text-sm rounded-xl',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 font-medium ${variants[variant]} ${sizes[size]} disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  )
}

export function Input({ label, required, placeholder, type = 'text', value, onChange, className = '' }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-[11px] font-medium text-gray-500 dark:text-dark-400">
          {required && <span className="text-red-500 mr-0.5">*</span>}
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="input-field"
      />
    </div>
  )
}

export function Select({ label, required, options, value, onChange, className = '' }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-[11px] font-medium text-gray-500 dark:text-dark-400">
          {required && <span className="text-red-500 mr-0.5">*</span>}
          {label}
        </label>
      )}
      <select value={value} onChange={onChange} className="input-field cursor-pointer">
        <option value="">Tanlash</option>
        {options.map(o => (
          <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>
        ))}
      </select>
    </div>
  )
}

export function PageHeader({ title, subtitle, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
      <div>
        <h1 className="text-lg font-medium text-gray-900 dark:text-dark-50">{title}</h1>
        {subtitle && <p className="text-xs text-gray-400 dark:text-dark-500 mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  )
}

export function StatCard({ icon: Icon, label, value, diff, diffType = 'up', color }) {
  const diffColors = { up: 'text-green-600 dark:text-green-400', down: 'text-red-500 dark:text-red-400', warn: 'text-amber-600 dark:text-amber-400' }
  return (
    <div className="stat-card">
      <div className="w-7 h-7 rounded-lg bg-gray-100 dark:bg-dark-800 flex items-center justify-center mb-3">
        <Icon size={15} className={color || 'text-gray-500 dark:text-dark-400'} />
      </div>
      <div className="text-[11px] text-gray-400 dark:text-dark-500 mb-1">{label}</div>
      <div className="text-xl font-medium font-mono text-gray-900 dark:text-dark-50">{value}</div>
      {diff && <div className={`text-[10px] mt-1 ${diffColors[diffType]}`}>{diff}</div>}
    </div>
  )
}

export function MapEmbed({ height = 220 }) {
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-dark-700">
      <iframe
        src="https://yandex.uz/map-widget/v1/?ll=69.279737%2C41.299496&z=11&l=map&pt=69.279737,41.299496,pm2rdl~69.220737,41.320496,pm2gnl~69.310737,41.280496,pm2gnl~69.250737,41.310496,pm2gnl~69.295737,41.260496,pm2gnl"
        width="100%"
        height={height}
        style={{ display: 'block', border: 'none' }}
        allowFullScreen
        title="Yandex Map"
      />
    </div>
  )
}

export function EmptyState({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-12 h-12 rounded-xl bg-gray-100 dark:bg-dark-800 flex items-center justify-center mb-3">
        <Icon size={22} className="text-gray-400 dark:text-dark-500" />
      </div>
      <div className="text-sm font-medium text-gray-600 dark:text-dark-300">{title}</div>
      {subtitle && <div className="text-xs text-gray-400 dark:text-dark-500 mt-1">{subtitle}</div>}
    </div>
  )
}

export function Toast({ message, type = 'success', onClose }) {
  const colors = {
    success: 'border-green-500 text-green-600 dark:text-green-400 bg-white dark:bg-dark-900',
    error: 'border-red-500 text-red-600 dark:text-red-400 bg-white dark:bg-dark-900',
  }
  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl border shadow-2xl text-sm font-medium page-enter ${colors[type]}`}>
      {message}
      <button onClick={onClose} className="ml-2 text-gray-400 hover:text-gray-600">×</button>
    </div>
  )
}
