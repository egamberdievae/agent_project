import { useState } from "react"
import { useProducts } from "../../hooks"
import { exportToExcel, exportToPDF, EXPORT_CONFIGS } from "../../lib/export"
import { formatMoney } from "../../lib/utils"
import SearchBar from "../../components/ui/SearchBar"
import Button from "../../components/ui/Button"
import Modal, { ConfirmModal } from "../../components/ui/Modal"
import Pagination from "../../components/ui/Pagination"
import { ProductSkeleton } from "../../components/ui/Skeleton"
import { useAppStore } from "../../store/useAppStore"
import { Plus, Download, Package, Edit2, Trash2, FileSpreadsheet, FileText } from "lucide-react"

const cats = ["Barchasi","Oziq-ovqat","Ichimlik","Sanoat","Maishiy"]
const PER_PAGE = 8

export default function AdminCatalog() {
  const addToast = useAppStore(s => s.addToast)
  const { data: products, loading, create, update, remove } = useProducts()
  const [search, setSearch] = useState("")
  const [cat, setCat] = useState("Barchasi")
  const [page, setPage] = useState(1)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [editTarget, setEditTarget] = useState(null)
  const [form, setForm] = useState({ name:"", category:"Oziq-ovqat", price:"", stock:"" })
  const [editForm, setEditForm] = useState({})
  const [formErr, setFormErr] = useState({})
  const [exportOpen, setExportOpen] = useState(false)

  const filtered = (products||[]).filter(p =>
    (cat==="Barchasi" || p.category===cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE)

  const validate = (f) => {
    const err = {}
    if (!f.name?.trim()) err.name = "Tovar nomi kiritilmagan"
    if (!f.price || isNaN(f.price) || Number(f.price) <= 0) err.price = "Narx noto'g'ri"
    if (!f.stock || isNaN(f.stock) || Number(f.stock) < 0) err.stock = "Miqdor noto'g'ri"
    return err
  }

  const handleAdd = async () => {
    const err = validate(form)
    setFormErr(err)
    if (Object.keys(err).length) return
    await create({ ...form, price: Number(form.price), stock: Number(form.stock), maxStock: Number(form.stock) * 2 })
    setAddOpen(false)
    setForm({ name:"", category:"Oziq-ovqat", price:"", stock:"" })
    setFormErr({})
  }

  const handleEdit = async () => {
    const err = validate(editForm)
    setFormErr(err)
    if (Object.keys(err).length) return
    await update(editTarget.id, { ...editForm, price: Number(editForm.price), stock: Number(editForm.stock) })
    setEditTarget(null)
    setFormErr({})
  }

  const stockColor = (p) => p.stock===0 ? "text-red-400" : p.stock/p.maxStock<0.2 ? "text-amber-400" : "text-emerald-400"
  const stockLabel = (p) => p.stock===0 ? "Tugagan" : `${p.stock} ta`
  const barColor = (p) => p.stock===0 ? "bg-red-500" : p.stock/p.maxStock<0.2 ? "bg-amber-500" : "bg-emerald-500"

  const ProductFormFields = ({ f, setF, err }) => (
    <div className="space-y-3">
      <div>
        <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Tovar nomi</label>
        <input value={f.name||""} onChange={e => setF(p=>({...p,name:e.target.value}))}
          className={`input w-full text-sm ${err.name?"border-red-500":""}`} placeholder="Arzon guruch 5kg"/>
        {err.name && <p className="text-xs text-red-400 mt-1">{err.name}</p>}
      </div>
      <div>
        <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Kategoriya</label>
        <select value={f.category||"Oziq-ovqat"} onChange={e => setF(p=>({...p,category:e.target.value}))} className="input w-full text-sm">
          {["Oziq-ovqat","Ichimlik","Sanoat","Maishiy"].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Narxi</label>
          <input type="number" value={f.price||""} onChange={e => setF(p=>({...p,price:e.target.value}))}
            className={`input w-full text-sm ${err.price?"border-red-500":""}`} placeholder="42000"/>
          {err.price && <p className="text-xs text-red-400 mt-1">{err.price}</p>}
        </div>
        <div>
          <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Miqdori</label>
          <input type="number" value={f.stock||""} onChange={e => setF(p=>({...p,stock:e.target.value}))}
            className={`input w-full text-sm ${err.stock?"border-red-500":""}`} placeholder="100"/>
          {err.stock && <p className="text-xs text-red-400 mt-1">{err.stock}</p>}
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-5 animate-fade-up">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Tovarlar katalogi</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">{(products||[]).length} ta tovar</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Button onClick={() => setExportOpen(!exportOpen)}><Download size={13}/>Export</Button>
            {exportOpen && (
              <div className="absolute right-0 top-9 z-20 bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl shadow-xl overflow-hidden w-44 animate-fade-in">
                <button onClick={() => { exportToExcel(filtered, EXPORT_CONFIGS.products.columns, EXPORT_CONFIGS.products.filename); addToast("Excel yuklandi!","success"); setExportOpen(false) }}
                  className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] transition-colors">
                  <FileSpreadsheet size={13} className="text-emerald-400"/>Excel (.xlsx)
                </button>
                <button onClick={() => { exportToPDF(filtered, EXPORT_CONFIGS.products.columns, EXPORT_CONFIGS.products.title, EXPORT_CONFIGS.products.filename); addToast("PDF yuklandi!","success"); setExportOpen(false) }}
                  className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] transition-colors border-t border-[rgb(var(--border))]">
                  <FileText size={13} className="text-red-400"/>PDF
                </button>
              </div>
            )}
          </div>
          <Button variant="primary" onClick={() => { setAddOpen(true); setFormErr({}) }}><Plus size={13}/>Tovar qo'shish</Button>
        </div>
      </div>

      <SearchBar value={search} onChange={v => { setSearch(v); setPage(1) }} placeholder="Tovar qidirish..." className="mb-3"/>
      <div className="flex gap-2 mb-5 flex-wrap">
        {cats.map(c => (
          <button key={c} onClick={() => { setCat(c); setPage(1) }}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${cat===c?"bg-[rgb(var(--text))] text-[rgb(var(--bg))] border-[rgb(var(--text))]":"bg-[rgb(var(--bg3))] text-[rgb(var(--text3))] border-[rgb(var(--border))] hover:border-[rgb(var(--border2))]"}`}>
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Array.from({length:8}).map((_,i) => <ProductSkeleton key={i}/>)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
            {paginated.map(p => (
              <div key={p.id} className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl overflow-hidden hover:border-[rgb(var(--border2))] transition-all hover:-translate-y-0.5 group">
                <div className="h-20 bg-[rgb(var(--bg3))] flex items-center justify-center border-b border-[rgb(var(--border))]">
                  <Package size={32} className="text-[rgb(var(--bg4))]"/>
                </div>
                <div className="p-3">
                  <div className="text-xs font-medium text-[rgb(var(--text))] truncate mb-0.5">{p.name}</div>
                  <div className="text-[10px] text-[rgb(var(--text3))] mb-2">{p.category}</div>
                  <div className="text-sm font-medium font-mono text-[rgb(var(--text))] mb-1">{formatMoney(p.price)} so'm</div>
                  <div className={`text-[10px] mb-1.5 ${stockColor(p)}`}>{stockLabel(p)}</div>
                  <div className="h-1 bg-[rgb(var(--bg4))] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${barColor(p)}`} style={{width:(p.stock/p.maxStock*100)+"%"}}/>
                  </div>
                </div>
                <div className="px-3 pb-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setEditTarget(p); setEditForm({name:p.name,category:p.category,price:p.price,stock:p.stock}); setFormErr({}) }}
                    className="flex-1 text-[10px] py-1.5 bg-[rgb(var(--bg3))] rounded-lg text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] flex items-center justify-center gap-1">
                    <Edit2 size={10}/>Tahrir
                  </button>
                  <button onClick={() => setDeleteTarget(p)}
                    className="flex-1 text-[10px] py-1.5 bg-red-950/30 rounded-lg text-red-400 hover:bg-red-950/50 flex items-center justify-center gap-1">
                    <Trash2 size={10}/>O'chir
                  </button>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && <div className="text-center py-12 text-sm text-[rgb(var(--text3))]"><div className="text-3xl mb-2">📦</div>Hech narsa topilmadi</div>}
          {filtered.length > PER_PAGE && (
            <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl">
              <Pagination page={page} total={filtered.length} perPage={PER_PAGE} onChange={setPage}/>
            </div>
          )}
        </>
      )}

      <Modal open={addOpen} onClose={() => { setAddOpen(false); setFormErr({}) }} title="Yangi tovar qo'shish"
        footer={<><Button onClick={() => setAddOpen(false)}>Bekor</Button><Button variant="primary" onClick={handleAdd}><Plus size={13}/>Qo'shish</Button></>}>
        <ProductFormFields f={form} setF={setForm} err={formErr}/>
      </Modal>

      <Modal open={!!editTarget} onClose={() => { setEditTarget(null); setFormErr({}) }} title="Tovarni tahrirlash"
        footer={<><Button onClick={() => setEditTarget(null)}>Bekor</Button><Button variant="primary" onClick={handleEdit}>Saqlash</Button></>}>
        <ProductFormFields f={editForm} setF={setEditForm} err={formErr}/>
      </Modal>

      <ConfirmModal
        open={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => remove(deleteTarget.id, deleteTarget.name)}
        title="Tovarni o'chirish"
        message={`"${deleteTarget?.name}" tovarini o'chirishni tasdiqlaysizmi?`}
        danger/>
    </div>
  )
}
