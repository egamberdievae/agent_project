import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Building2, Package, Users, Receipt, X } from 'lucide-react'
import { stores, products, agents } from '../../data/mock'

const allItems = [
  ...stores.map(s => ({ type:"dokon", label:s.name, sub:s.address, icon:"store", path:"/admin/stores" })),
  ...products.map(p => ({ type:"tovar", label:p.name, sub:p.category, icon:"package", path:"/admin/catalog" })),
  ...agents.map(a => ({ type:"agent", label:a.name, sub:a.zone, icon:"users", path:"/admin/agents" })),
]

const icons = { store:<Building2 size={13}/>, package:<Package size={13}/>, users:<Users size={13}/> }
const typeColor = { dokon:"text-blue-400", tovar:"text-emerald-400", agent:"text-amber-400" }

export default function GlobalSearch({ open, onClose }) {
  const [q, setQ] = useState("")
  const [idx, setIdx] = useState(0)
  const nav = useNavigate()
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) { setQ(""); setIdx(0); setTimeout(() => inputRef.current?.focus(), 50) }
  }, [open])

  useEffect(() => {
    const down = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); open ? onClose() : null }
      if (!open) return
      if (e.key === "ArrowDown") { e.preventDefault(); setIdx(i => Math.min(i+1, filtered.length-1)) }
      if (e.key === "ArrowUp") { e.preventDefault(); setIdx(i => Math.max(i-1, 0)) }
      if (e.key === "Enter" && filtered[idx]) { nav(filtered[idx].path); onClose() }
    }
    window.addEventListener("keydown", down)
    return () => window.removeEventListener("keydown", down)
  }, [open, idx])

  const filtered = q.trim()
    ? allItems.filter(i => i.label.toLowerCase().includes(q.toLowerCase()) || i.sub.toLowerCase().includes(q.toLowerCase()))
    : allItems.slice(0, 8)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-2xl shadow-2xl overflow-hidden animate-fade-up">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[rgb(var(--border))]">
          <Search size={15} className="text-[rgb(var(--text3))] flex-shrink-0" />
          <input ref={inputRef} value={q} onChange={e => { setQ(e.target.value); setIdx(0) }}
            placeholder="Do'kon, tovar, agent qidirish..."
            className="flex-1 bg-transparent outline-none text-sm text-[rgb(var(--text))] placeholder:text-[rgb(var(--text3))]" />
          {q && <button onClick={() => setQ("")} className="text-[rgb(var(--text3))] hover:text-[rgb(var(--text2))]"><X size={13}/></button>}
          <kbd className="text-[10px] px-1.5 py-0.5 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded text-[rgb(var(--text3))] font-mono">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto">
          {filtered.length === 0 && (
            <div className="py-10 text-center text-sm text-[rgb(var(--text3))]">Hech narsa topilmadi</div>
          )}
          {filtered.map((item, i) => (
            <div key={i} onClick={() => { nav(item.path); onClose() }}
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors ${i === idx ? "bg-[rgb(var(--bg3))]" : "hover:bg-[rgb(var(--bg3))]"}`}
              onMouseEnter={() => setIdx(i)}>
              <div className="w-7 h-7 rounded-lg bg-[rgb(var(--bg4))] flex items-center justify-center text-[rgb(var(--text3))] flex-shrink-0">
                {icons[item.icon]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-[rgb(var(--text))] truncate">{item.label}</div>
                <div className="text-xs text-[rgb(var(--text3))] truncate">{item.sub}</div>
              </div>
              <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border border-current/30 bg-current/10 ${typeColor[item.type]}`}>
                {item.type}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 px-4 py-2.5 border-t border-[rgb(var(--border))] text-[10px] text-[rgb(var(--text3))]">
          <span className="flex items-center gap-1"><kbd className="font-mono px-1 py-0.5 bg-[rgb(var(--bg3))] rounded border border-[rgb(var(--border))]">↑↓</kbd>navigatsiya</span>
          <span className="flex items-center gap-1"><kbd className="font-mono px-1 py-0.5 bg-[rgb(var(--bg3))] rounded border border-[rgb(var(--border))]">↵</kbd>ochish</span>
          <span className="flex items-center gap-1"><kbd className="font-mono px-1 py-0.5 bg-[rgb(var(--bg3))] rounded border border-[rgb(var(--border))]">ESC</kbd>yopish</span>
        </div>
      </div>
    </div>
  )
}
