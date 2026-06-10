import { useAppStore } from '../../store/useAppStore'
import { Check, X, AlertCircle, Info } from 'lucide-react'

const icons = {
  success: <Check size={14} className="text-emerald-400" />,
  error: <X size={14} className="text-red-400" />,
  warning: <AlertCircle size={14} className="text-amber-400" />,
  info: <Info size={14} className="text-blue-400" />,
}
const borders = {
  success: 'border-emerald-900/50', error: 'border-red-900/50',
  warning: 'border-amber-900/50', info: 'border-blue-900/50',
}

export default function Toast() {
  const toasts = useAppStore(s => s.toasts)
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className={`flex items-center gap-2 bg-[rgb(var(--bg2))] border ${borders[t.type]} rounded-xl px-4 py-3 shadow-2xl animate-fade-up text-sm text-[rgb(var(--text))] pointer-events-auto`}>
          {icons[t.type]}
          {t.msg}
        </div>
      ))}
    </div>
  )
}
