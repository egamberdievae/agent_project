import { useEffect } from 'react'
import { X } from 'lucide-react'
import Button from './Button'

export default function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose?.() }
    if (open) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose?.()}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />
      <div className="relative w-full max-w-md bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-2xl shadow-2xl animate-fade-up">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[rgb(var(--border))]">
          <h2 className="text-sm font-medium text-[rgb(var(--text))]">{title}</h2>
          <button onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-[rgb(var(--text3))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))] transition-all">
            <X size={14} />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer && <div className="px-5 pb-4 flex gap-2 justify-end">{footer}</div>}
      </div>
    </div>
  )
}

export function ConfirmModal({ open, onClose, onConfirm, title, message, danger }) {
  return (
    <Modal open={open} onClose={onClose} title={title || "Tasdiqlash"}
      footer={<>
        <Button onClick={onClose}>Bekor qilish</Button>
        <Button variant={danger ? "danger" : "primary"} onClick={() => { onConfirm?.(); onClose?.() }}>
          {danger ? "O'chirish" : "Tasdiqlash"}
        </Button>
      </>}>
      <p className="text-sm text-[rgb(var(--text2))]">{message}</p>
    </Modal>
  )
}
