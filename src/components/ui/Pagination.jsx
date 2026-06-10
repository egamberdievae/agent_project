import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, total, perPage = 10, onChange }) {
  const totalPages = Math.ceil(total / perPage)
  if (totalPages <= 1) return null

  const pages = []
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) pages.push(i)
    else if (pages[pages.length-1] !== '...') pages.push('...')
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-[rgb(var(--border))]">
      <div className="text-xs text-[rgb(var(--text3))]">
        {Math.min((page-1)*perPage+1, total)} – {Math.min(page*perPage, total)} / {total} ta
      </div>
      <div className="flex items-center gap-1">
        <button onClick={() => onChange(page-1)} disabled={page===1}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-[rgb(var(--text3))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))] disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <ChevronLeft size={13}/>
        </button>
        {pages.map((p, i) => p === '...'
          ? <span key={i} className="w-7 text-center text-xs text-[rgb(var(--text3))]">…</span>
          : <button key={p} onClick={() => onChange(p)}
              className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs transition-all ${
                p === page ? 'bg-[rgb(var(--text))] text-[rgb(var(--bg))] font-medium'
                : 'text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))]'
              }`}>{p}</button>
        )}
        <button onClick={() => onChange(page+1)} disabled={page===totalPages}
          className="w-7 h-7 flex items-center justify-center rounded-lg text-[rgb(var(--text3))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))] disabled:opacity-30 disabled:cursor-not-allowed transition-all">
          <ChevronRight size={13}/>
        </button>
      </div>
    </div>
  )
}
