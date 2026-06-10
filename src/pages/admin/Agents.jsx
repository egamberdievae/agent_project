import { useState } from "react"
import { useAgents } from "../../hooks"
import { exportToExcel, exportToPDF, EXPORT_CONFIGS } from "../../lib/export"
import { formatMoney } from "../../lib/utils"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import Modal, { ConfirmModal } from "../../components/ui/Modal"
import { TableSkeleton } from "../../components/ui/Skeleton"
import Pagination from "../../components/ui/Pagination"
import { useAppStore } from "../../store/useAppStore"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { Plus, Edit2, Eye, MapPin, TrendingUp, Star, Trash2, Download, FileSpreadsheet, FileText } from "lucide-react"

const kpiData = {
  1:[{d:"Du",s:8},{d:"Se",s:11},{d:"Ch",s:9},{d:"Pa",s:13},{d:"Ju",s:10},{d:"Bu",s:12}],
  2:[{d:"Du",s:7},{d:"Se",s:9},{d:"Ch",s:11},{d:"Pa",s:8},{d:"Ju",s:12},{d:"Bu",s:9}],
  3:[{d:"Du",s:5},{d:"Se",s:7},{d:"Ch",s:6},{d:"Pa",s:9},{d:"Ju",s:8},{d:"Bu",s:6}],
  4:[{d:"Du",s:12},{d:"Se",s:14},{d:"Ch",s:11},{d:"Pa",s:15},{d:"Ju",s:13},{d:"Bu",s:15}],
  5:[{d:"Du",s:9},{d:"Se",s:10},{d:"Ch",s:12},{d:"Pa",s:11},{d:"Ju",s:10},{d:"Bu",s:11}],
}
const PER_PAGE = 8

export default function AdminAgents() {
  const addToast = useAppStore(s => s.addToast)
  const { data: agents, loading, create, update, remove } = useAgents()
  const [selected, setSelected] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [editTarget, setEditTarget] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [editErr, setEditErr] = useState({})
  const [addOpen, setAddOpen] = useState(false)
  const [addForm, setAddForm] = useState({ name:"", zone:"Yunusobod", phone:"" })
  const [addErr, setAddErr] = useState({})
  const [page, setPage] = useState(1)
  const [exportOpen, setExportOpen] = useState(false)

  const agentList = agents || []
  const paginated = agentList.slice((page-1)*PER_PAGE, page*PER_PAGE)

  const validateAdd = () => {
    const err = {}
    if (!addForm.name?.trim()) err.name = "Ism kiritilmagan"
    if (!addForm.zone?.trim()) err.zone = "Hudud kiritilmagan"
    setAddErr(err)
    return !Object.keys(err).length
  }

  const validateEdit = () => {
    const err = {}
    if (!editForm.name?.trim()) err.name = "Ism kiritilmagan"
    setEditErr(err)
    return !Object.keys(err).length
  }

  return (
    <div className="p-5 animate-fade-up">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Agentlar</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">{agentList.length} ta agent</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Button onClick={() => setExportOpen(!exportOpen)}><Download size={13}/>Export</Button>
            {exportOpen && (
              <div className="absolute right-0 top-9 z-20 bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl shadow-xl overflow-hidden w-44 animate-fade-in">
                <button onClick={() => { exportToExcel(agentList, EXPORT_CONFIGS.agents.columns, EXPORT_CONFIGS.agents.filename); addToast("Excel yuklandi!","success"); setExportOpen(false) }}
                  className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))]">
                  <FileSpreadsheet size={13} className="text-emerald-400"/>Excel
                </button>
                <button onClick={() => { exportToPDF(agentList, EXPORT_CONFIGS.agents.columns, EXPORT_CONFIGS.agents.title, EXPORT_CONFIGS.agents.filename); addToast("PDF yuklandi!","success"); setExportOpen(false) }}
                  className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] border-t border-[rgb(var(--border))]">
                  <FileText size={13} className="text-red-400"/>PDF
                </button>
              </div>
            )}
          </div>
          <Button variant="primary" onClick={() => { setAddOpen(true); setAddErr({}) }}><Plus size={13}/>Agent qo'shish</Button>
        </div>
      </div>

      <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[580px]">
            <thead>
              <tr className="border-b border-[rgb(var(--border))]">
                {["Agent","Hudud","Bugun","Oylik","KPI","Holat",""].map(h => (
                  <th key={h} className="text-left text-[rgb(var(--text3))] font-medium px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? <tr><td colSpan={7}><TableSkeleton rows={5} cols={6}/></td></tr>
                : paginated.map(a => (
                  <tr key={a.id} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--bg3))] transition-colors group cursor-pointer" onClick={() => setSelected(a)}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-[rgb(var(--bg4))] border border-[rgb(var(--border))] flex items-center justify-center text-[10px] font-medium text-[rgb(var(--text2))]">{a.initials}</div>
                          <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[rgb(var(--bg2))] ${a.status==="online"?"bg-emerald-400":"bg-amber-400"}`}/>
                        </div>
                        <div>
                          <div className="font-medium text-[rgb(var(--text))]">{a.name}</div>
                          <div className="text-[10px] text-[rgb(var(--text3))]">{a.name.toLowerCase().replace(" ",".")}@saletrack.uz</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[rgb(var(--text2))]"><div className="flex items-center gap-1"><MapPin size={10}/>{a.zone}</div></td>
                    <td className="px-4 py-3 font-mono text-emerald-400">{a.sales} ta</td>
                    <td className="px-4 py-3 font-mono text-[rgb(var(--text))]">{a.monthlySales} ta</td>
                    <td className="px-4 py-3"><Badge variant={a.kpi.includes("A")?"green":a.kpi.includes("B")?"amber":"gray"}>{a.kpi}</Badge></td>
                    <td className="px-4 py-3"><Badge variant={a.status==="online"?"green":"amber"}>{a.status==="online"?"Online":"Away"}</Badge></td>
                    <td className="px-4 py-3" onClick={e => e.stopPropagation()}>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => setSelected(a)} className="text-[rgb(var(--text3))] hover:text-[rgb(var(--text))]"><Eye size={13}/></button>
                        <button onClick={() => { setEditTarget(a); setEditForm({name:a.name,zone:a.zone}); setEditErr({}) }} className="text-[rgb(var(--text3))] hover:text-[rgb(var(--text))]"><Edit2 size={13}/></button>
                        <button onClick={() => setDeleteTarget(a)} className="text-[rgb(var(--text3))] hover:text-red-400"><Trash2 size={13}/></button>
                      </div>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
        <Pagination page={page} total={agentList.length} perPage={PER_PAGE} onChange={setPage}/>
      </div>

      {/* Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Agent profili">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 pb-4 border-b border-[rgb(var(--border))]">
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-[rgb(var(--bg4))] border border-[rgb(var(--border))] flex items-center justify-center text-lg font-medium text-[rgb(var(--text2))]">{selected.initials}</div>
                <div className={`absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2 border-[rgb(var(--bg2))] ${selected.status==="online"?"bg-emerald-400":"bg-amber-400"}`}/>
              </div>
              <div>
                <div className="font-medium text-[rgb(var(--text))] text-sm">{selected.name}</div>
                <div className="text-xs text-[rgb(var(--text3))] flex items-center gap-1 mt-0.5"><MapPin size={10}/>{selected.zone}</div>
                <Badge variant={selected.kpi.includes("A")?"green":"amber"} className="mt-1">KPI: {selected.kpi}</Badge>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon:<TrendingUp size={12}/>, label:"Bugun", val:selected.sales+" ta", color:"text-emerald-400" },
                { icon:<Star size={12}/>, label:"Oylik", val:selected.monthlySales+" ta", color:"text-[rgb(var(--text))]" },
                { icon:<MapPin size={12}/>, label:"Hudud", val:selected.zone.split(" ")[0], color:"text-[rgb(var(--text))]" },
              ].map(s => (
                <div key={s.label} className="bg-[rgb(var(--bg3))] rounded-xl p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-[rgb(var(--text3))] mb-1">{s.icon}<span className="text-[10px]">{s.label}</span></div>
                  <div className={`text-sm font-medium font-mono ${s.color}`}>{s.val}</div>
                </div>
              ))}
            </div>
            <div>
              <div className="text-xs text-[rgb(var(--text3))] mb-2">Haftalik sotuv</div>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={kpiData[selected.id]||kpiData[1]} barSize={18}>
                  <XAxis dataKey="d" tick={{fontSize:9,fill:"rgb(var(--text3))"}} axisLine={false} tickLine={false}/>
                  <YAxis hide/>
                  <Tooltip contentStyle={{background:"rgb(var(--bg2))",border:"1px solid rgb(var(--border))",borderRadius:8,fontSize:10}}/>
                  <Bar dataKey="s" fill="rgb(var(--text))" radius={[3,3,0,0]} opacity={0.85}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-2">
              <Button fullWidth onClick={() => { setEditTarget(selected); setEditForm({name:selected.name,zone:selected.zone}); setSelected(null) }}><Edit2 size={13}/>Tahrirlash</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Yangi agent qo'shish"
        footer={<><Button onClick={() => setAddOpen(false)}>Bekor</Button>
          <Button variant="primary" onClick={async () => {
            if (!validateAdd()) return
            const initials = addForm.name.split(" ").map(w=>w[0]).join("").toUpperCase().slice(0,2)
            await create({ ...addForm, initials, sales:0, monthlySales:0, kpi:"B" })
            setAddOpen(false)
            setAddForm({name:"",zone:"Yunusobod",phone:""})
          }}><Plus size={13}/>Qo'shish</Button></>}>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> To'liq ism</label>
            <input value={addForm.name} onChange={e => setAddForm(f=>({...f,name:e.target.value}))}
              className={`input w-full text-sm ${addErr.name?"border-red-500":""}`} placeholder="Jasur Toshmatov"/>
            {addErr.name && <p className="text-xs text-red-400 mt-1">{addErr.name}</p>}
          </div>
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> Hudud</label>
            <select value={addForm.zone} onChange={e => setAddForm(f=>({...f,zone:e.target.value}))} className={`input w-full text-sm ${addErr.zone?"border-red-500":""}`}>
              {["Yunusobod","Chilonzor","Mirzo Ulugbek","Sergeli","Shayxontohur","Uchtepa","Yakkasaroy"].map(z=><option key={z}>{z}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Telefon</label>
            <input type="tel" value={addForm.phone} onChange={e => setAddForm(f=>({...f,phone:e.target.value}))}
              className="input w-full text-sm" placeholder="+998 90 123 45 67"/>
          </div>
        </div>
      </Modal>

      {/* Edit Modal */}
      <Modal open={!!editTarget} onClose={() => setEditTarget(null)} title="Agentni tahrirlash"
        footer={<><Button onClick={() => setEditTarget(null)}>Bekor</Button>
          <Button variant="primary" onClick={async () => {
            if (!validateEdit()) return
            await update(editTarget.id, editForm)
            setEditTarget(null)
          }}>Saqlash</Button></>}>
        {editTarget && (
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5"><span className="text-red-400">*</span> To'liq ism</label>
              <input value={editForm.name||""} onChange={e => setEditForm(f=>({...f,name:e.target.value}))}
                className={`input w-full text-sm ${editErr.name?"border-red-500":""}`}/>
              {editErr.name && <p className="text-xs text-red-400 mt-1">{editErr.name}</p>}
            </div>
            <div>
              <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Hudud</label>
              <select value={editForm.zone||""} onChange={e => setEditForm(f=>({...f,zone:e.target.value}))} className="input w-full text-sm">
                {["Yunusobod","Chilonzor","Mirzo Ulugbek","Sergeli","Shayxontohur","Uchtepa","Yakkasaroy"].map(z=><option key={z}>{z}</option>)}
              </select>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmModal
        open={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => remove(deleteTarget.id, deleteTarget.name)}
        title="Agentni o'chirish"
        message={`"${deleteTarget?.name}" agentni o'chirishni tasdiqlaysizmi?`}
        danger/>
    </div>
  )
}
