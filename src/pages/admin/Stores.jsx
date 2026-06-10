import { useState } from "react"
import { useStores } from "../../hooks"
import { exportToExcel, exportToPDF, EXPORT_CONFIGS } from "../../lib/export"
import { formatMoney } from "../../lib/utils"
import SearchBar from "../../components/ui/SearchBar"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import Modal, { ConfirmModal } from "../../components/ui/Modal"
import Pagination from "../../components/ui/Pagination"
import { TableSkeleton } from "../../components/ui/Skeleton"
import { useAppStore } from "../../store/useAppStore"
import { Plus, Download, Eye, Edit2, Trash2, MapPin, TrendingUp, Calendar, FileText, FileSpreadsheet } from "lucide-react"

const statusBadge = {
  active: <Badge variant="green">Faol</Badge>,
  warning: <Badge variant="amber">Kam tashrif</Badge>,
  debt: <Badge variant="red">Qarzli</Badge>,
}
const filters = ["Barchasi", "Faol", "Qarzli", "Kam tashrif"]
const PER_PAGE = 8

export default function AdminStores() {
  const addToast = useAppStore(s => s.addToast)
  const { data: stores, loading, create, update, remove } = useStores()
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("Barchasi")
  const [page, setPage] = useState(1)
  const [selectedStore, setSelectedStore] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [editTarget, setEditTarget] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [editErr, setEditErr] = useState({})
  const [addOpen, setAddOpen] = useState(false)
  const [addForm, setAddForm] = useState({ name:"", address:"", agent:"J. Toshmatov" })
  const [addErr, setAddErr] = useState({})
  const [exportOpen, setExportOpen] = useState(false)

  const filtered = (stores || []).filter(s => {
    const ms = s.name.toLowerCase().includes(search.toLowerCase()) || s.address.toLowerCase().includes(search.toLowerCase())
    if (filter === "Faol") return ms && s.status === "active"
    if (filter === "Qarzli") return ms && s.status === "debt"
    if (filter === "Kam tashrif") return ms && s.status === "warning"
    return ms
  })
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE)

  const openEdit = (s) => {
    setEditTarget(s)
    setEditForm({ name: s.name, address: s.address, agent: s.agent })
    setEditErr({})
  }

  const validateEdit = () => {
    const err = {}
    if (!editForm.name?.trim()) err.name = "Ism kiritilmagan"
    if (!editForm.address?.trim()) err.address = "Manzil kiritilmagan"
    setEditErr(err)
    return !Object.keys(err).length
  }

  const validateAdd = () => {
    const err = {}
    if (!addForm.name?.trim()) err.name = "Dokon nomi kiritilmagan"
    if (!addForm.address?.trim()) err.address = "Manzil kiritilmagan"
    setAddErr(err)
    return !Object.keys(err).length
  }

  const handleExcel = () => {
    exportToExcel(filtered, EXPORT_CONFIGS.stores.columns, EXPORT_CONFIGS.stores.filename)
    addToast("Excel fayl yuklandi!", "success")
    setExportOpen(false)
  }

  const handlePDF = () => {
    exportToPDF(filtered, EXPORT_CONFIGS.stores.columns, EXPORT_CONFIGS.stores.title, EXPORT_CONFIGS.stores.filename)
    addToast("PDF fayl yuklandi!", "success")
    setExportOpen(false)
  }

  return (
    <div className="p-5 animate-fade-up">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Do'konlar</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">Jami {filtered.length} ta</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Button onClick={() => setExportOpen(!exportOpen)}>
              <Download size={13}/>Export
            </Button>
            {exportOpen && (
              <div className="absolute right-0 top-9 z-20 bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl shadow-xl overflow-hidden w-44 animate-fade-in">
                <button onClick={handleExcel} className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] transition-colors">
                  <FileSpreadsheet size={13} className="text-emerald-400"/>Excel (.xlsx)
                </button>
                <button onClick={handlePDF} className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] transition-colors border-t border-[rgb(var(--border))]">
                  <FileText size={13} className="text-red-400"/>PDF
                </button>
              </div>
            )}
          </div>
          <Button variant="primary" onClick={() => { setAddOpen(true); setAddErr({}) }}>
            <Plus size={13}/>Qo'shish
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <SearchBar value={search} onChange={v => { setSearch(v); setPage(1) }} placeholder="Do'kon yoki manzil..." className="flex-1"/>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {filters.map(f => (
          <button key={f} onClick={() => { setFilter(f); setPage(1) }}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
              filter===f ? "bg-[rgb(var(--text))] text-[rgb(var(--bg))] border-[rgb(var(--text))]"
              : "bg-[rgb(var(--bg3))] text-[rgb(var(--text3))] border-[rgb(var(--border))] hover:border-[rgb(var(--border2))]"
            }`}>{f}</button>
        ))}
      </div>

      <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[640px]">
            <thead>
              <tr className="border-b border-[rgb(var(--border))]">
                {["Do'kon", "Manzil", "Agent", "Oxirgi tashrif", "Oy sotuvlari", "Holat", ""].map(h => (
                  <th key={h} className="text-left text-[rgb(var(--text3))] font-medium px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? <tr><td colSpan={7}><TableSkeleton rows={PER_PAGE} cols={6}/></td></tr>
                : paginated.map(s => (
                  <tr key={s.id} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--bg3))] transition-colors group cursor-pointer" onClick={() => setSelectedStore(s)}>
                    <td className="px-4 py-3 font-medium text-[rgb(var(--text))] whitespace-nowrap">{s.name}</td>
                    <td className="px-4 py-3 text-[rgb(var(--text2))]">{s.address}</td>
                    <td className="px-4 py-3 text-[rgb(var(--text2))] whitespace-nowrap">{s.agent}</td>
                    <td className="px-4 py-3 font-mono text-[rgb(var(--text2))] whitespace-nowrap">{s.lastVisit}</td>
                    <td className="px-4 py-3 font-mono text-emerald-400 whitespace-nowrap">{formatMoney(s.monthlySales)}</td>
                    <td className="px-4 py-3">{statusBadge[s.status]}</td>
                    <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setSelectedStore(s)} title="Ko'rish" className="text-[rgb(var(--text3))] hover:text-[rgb(var(--text))]"><Eye size={13}/></button>
                        <button onClick={() => openEdit(s)} title="Tahrirlash" className="text-[rgb(var(--text3))] hover:text-[rgb(var(--text))]"><Edit2 size={13}/></button>
                        <button onClick={() => setDeleteTarget(s)} title="O'chirish" className="text-[rgb(var(--text3))] hover:text-red-400"><Trash2 size={13}/></button>
                      </div>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
        {!loading && filtered.length === 0 && (
          <div className="text-center py-12 text-sm text-[rgb(var(--text3))]"><div className="text-3xl mb-2">🔍</div>Hech narsa topilmadi</div>
        )}
        <Pagination page={page} total={filtered.length} perPage={PER_PAGE} onChange={setPage}/>
      </div>

      {/* Detail Modal */}
      <Modal open={!!selectedStore} onClose={() => setSelectedStore(null)} title="Do'kon ma'lumotlari">
        {selectedStore && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-4 border-b border-[rgb(var(--border))]">
              <div className="w-12 h-12 rounded-xl bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] flex items-center justify-center text-xl font-medium text-[rgb(var(--text2))]">
                {selectedStore.name[0]}
              </div>
              <div className="flex-1">
                <div className="font-medium text-[rgb(var(--text))]">{selectedStore.name}</div>
                <div className="text-xs text-[rgb(var(--text3))] flex items-center gap-1 mt-0.5"><MapPin size={10}/>{selectedStore.address}</div>
              </div>
              {statusBadge[selectedStore.status]}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[10px] text-[rgb(var(--text3))] mb-1 flex items-center gap-1"><TrendingUp size={10}/>Oy sotuvlari</div>
                <div className="text-base font-medium font-mono text-emerald-400">{formatMoney(selectedStore.monthlySales)}</div>
              </div>
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[10px] text-[rgb(var(--text3))] mb-1 flex items-center gap-1"><Calendar size={10}/>Oxirgi tashrif</div>
                <div className="text-sm font-medium text-[rgb(var(--text))]">{selectedStore.lastVisit}</div>
              </div>
            </div>
            {selectedStore.debt > 0 && (
              <div className="bg-red-950/30 border border-red-900/30 rounded-xl p-3">
                <div className="text-xs font-medium text-red-400 mb-1">Qarz mavjud</div>
                <div className="text-lg font-mono font-medium text-red-400">{formatMoney(selectedStore.debt)} so'm</div>
                <div className="text-[10px] text-red-500 mt-0.5">{selectedStore.debtDays} kundan beri</div>
              </div>
            )}
            <div className="text-sm text-[rgb(var(--text2))] flex items-center gap-2"><MapPin size={13}/>Mas'ul agent: {selectedStore.agent}</div>
            <div className="flex gap-2 pt-1">
              <Button fullWidth onClick={() => { openEdit(selectedStore); setSelectedStore(null) }}><Edit2 size={13}/>Tahrirlash</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Yangi do'kon qo'shish"
        footer={<>
          <Button onClick={() => setAddOpen(false)}>Bekor qilish</Button>
          <Button variant="primary" onClick={async () => {
            if (!validateAdd()) return
            await create(addForm)
            setAddOpen(false)
            setAddForm({ name:"", address:"", agent:"J. Toshmatov" })
          }}><Plus size={13}/>Qo'shish</Button>
        </>}>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Do'kon nomi</label>
            <input value={addForm.name} onChange={e => setAddForm(f => ({...f, name:e.target.value}))}
              className={`input w-full text-sm ${addErr.name ? "border-red-500" : ""}`} placeholder="Baraka Supermarket"/>
            {addErr.name && <p className="text-xs text-red-400 mt-1">{addErr.name}</p>}
          </div>
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Manzil</label>
            <input value={addForm.address} onChange={e => setAddForm(f => ({...f, address:e.target.value}))}
              className={`input w-full text-sm ${addErr.address ? "border-red-500" : ""}`} placeholder="Chilonzor, 9-kvartal"/>
            {addErr.address && <p className="text-xs text-red-400 mt-1">{addErr.address}</p>}
          </div>
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Agent</label>
            <select value={addForm.agent} onChange={e => setAddForm(f => ({...f, agent:e.target.value}))} className="input w-full text-sm">
              {["J. Toshmatov","M. Karimova","S. Rahimov","B. Usmonov","Z. Azimova"].map(a => <option key={a}>{a}</option>)}
            </select>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Do'konni tahrirlash"
        footer={<>
          <Button onClick={() => setEditTarget(null)}>Bekor qilish</Button>
          <Button variant="primary" onClick={async () => {
            if (!validateEdit()) return
            await update(editTarget.id, editForm)
            setEditTarget(null)
          }}>Saqlash</Button>
        </>}>
        {editTarget && (
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Do'kon nomi</label>
              <input value={editForm.name||""} onChange={e => setEditForm(f => ({...f, name:e.target.value}))}
                className={`input w-full text-sm ${editErr.name ? "border-red-500" : ""}`}/>
              {editErr.name && <p className="text-xs text-red-400 mt-1">{editErr.name}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Manzil</label>
              <input value={editForm.address||""} onChange={e => setEditForm(f => ({...f, address:e.target.value}))}
                className={`input w-full text-sm ${editErr.address ? "border-red-500" : ""}`}/>
              {editErr.address && <p className="text-xs text-red-400 mt-1">{editErr.address}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Agent</label>
              <select value={editForm.agent||""} onChange={e => setEditForm(f => ({...f, agent:e.target.value}))} className="input w-full text-sm">
                {["J. Toshmatov","M. Karimova","S. Rahimov","B. Usmonov","Z. Azimova"].map(a => <option key={a}>{a}</option>)}
              </select>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete */}
      <ConfirmModal
        open={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => remove(deleteTarget.id, deleteTarget.name)}
        title="Do'konni o'chirish"
        message={`"${deleteTarget?.name}" do'konini o'chirishni tasdiqlaysizmi?`}
        danger
      />
    </div>
  )
}
