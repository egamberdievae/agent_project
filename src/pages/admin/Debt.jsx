import { useState } from "react"
import { stores } from "../../data/mock"
import { exportToExcel, exportToPDF, EXPORT_CONFIGS } from "../../lib/export"
import { formatMoney } from "../../lib/utils"
import SearchBar from "../../components/ui/SearchBar"
import Badge from "../../components/ui/Badge"
import Button from "../../components/ui/Button"
import Modal, { ConfirmModal } from "../../components/ui/Modal"
import { StatCard } from "../../components/ui/Card"
import Pagination from "../../components/ui/Pagination"
import { useAppStore } from "../../store/useAppStore"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"
import { MessageSquare, Eye, Check, Download, Send, AlertCircle, Clock, Calendar, FileSpreadsheet, FileText, X } from "lucide-react"

const debtData = [
  {month:"Yan",debt:42},{month:"Fev",debt:58},{month:"Mar",debt:51},
  {month:"Apr",debt:67},{month:"May",debt:74},{month:"Iyn",debt:84.5},
]
const PER_PAGE = 6
const SMS_TEMPLATES = [
  "Hurmatli mijoz, sizning {amount} so'm miqdoridagi qarzingizni to'lash muddati o'tgan. Iltimos, imkon qadar tezroq to'lang.",
  "Eslatma: {amount} so'm qarzingiz mavjud. Muddati {days} kun oldin o'tgan. Bog'lanish: +998 71 123 45 67",
  "SaleTrack: {name} do'koni uchun {amount} so'm qarz mavjud. Iltimos to'lang yoki biz bilan bog'laning.",
]

export default function AdminDebt() {
  const addToast = useAppStore(s => s.addToast)
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("Barchasi")
  const [page, setPage] = useState(1)
  const [selectedDebt, setSelectedDebt] = useState(null)
  const [smsTarget, setSmsTarget] = useState(null)
  const [smsBulkOpen, setSmsBulkOpen] = useState(false)
  const [smsTemplate, setSmsTemplate] = useState(0)
  const [paidTarget, setPaidTarget] = useState(null)
  const [exportOpen, setExportOpen] = useState(false)

  const debtors = stores.filter(s => s.debt > 0)
  const filtered = debtors.filter(s => {
    const ms = s.name.toLowerCase().includes(search.toLowerCase())
    if (filter === "Muddati o'tgan") return ms && s.debtDays > 10
    if (filter === "Bu oy") return ms && s.debtDays <= 30
    return ms
  })
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE)
  const totalDebt = debtors.reduce((a,s) => a+s.debt, 0)
  const overdueCount = debtors.filter(s => s.debtDays > 10).length

  const smsText = (store, tmpl) => SMS_TEMPLATES[tmpl]
    .replace("{amount}", formatMoney(store?.debt || 0))
    .replace("{days}", store?.debtDays || 0)
    .replace("{name}", store?.name || "")

  const sendSMS = (store) => {
    addToast(`${store.name} ga SMS yuborildi!`, "success")
    setSmsTarget(null)
  }

  const sendBulkSMS = () => {
    addToast(`${filtered.length} ta do'konga SMS yuborildi!`, "success")
    setSmsBulkOpen(false)
  }

  const markPaid = (store) => {
    addToast(`${store.name} to'landi deb belgilandi!`, "success")
    setPaidTarget(null)
  }

  return (
    <div className="p-5 animate-fade-up space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Qarzdorlar</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">Jami {formatMoney(totalDebt)} so'm qarz</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setSmsBulkOpen(true)}><Send size={13}/>SMS yuborish</Button>
          <div className="relative">
            <Button onClick={() => setExportOpen(!exportOpen)}><Download size={13}/>Export</Button>
            {exportOpen && (
              <div className="absolute right-0 top-9 z-20 bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl shadow-xl overflow-hidden w-44 animate-fade-in">
                <button onClick={() => { exportToExcel(filtered, EXPORT_CONFIGS.debts.columns, EXPORT_CONFIGS.debts.filename); addToast("Excel yuklandi!","success"); setExportOpen(false) }}
                  className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] transition-colors">
                  <FileSpreadsheet size={13} className="text-emerald-400"/>Excel
                </button>
                <button onClick={() => { exportToPDF(filtered, EXPORT_CONFIGS.debts.columns, EXPORT_CONFIGS.debts.title, EXPORT_CONFIGS.debts.filename); addToast("PDF yuklandi!","success"); setExportOpen(false) }}
                  className="flex items-center gap-2.5 w-full px-4 py-2.5 text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] transition-colors border-t border-[rgb(var(--border))]">
                  <FileText size={13} className="text-red-400"/>PDF
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={<AlertCircle size={15} className="text-[rgb(var(--text2))]"/>} label="Jami qarz" value={formatMoney(totalDebt)} diff="+12% o'tgan oydan" diffType="down"/>
        <StatCard icon={<Clock size={15} className="text-[rgb(var(--text2))]"/>} label="Muddati o'tgan" value={`${overdueCount} ta`} diff="Shoshilinch" diffType="down"/>
        <StatCard icon={<Check size={15} className="text-[rgb(var(--text2))]"/>} label="Bu oyda to'langan" value="28.3M" diff="+8 ta do'kon" diffType="up"/>
        <StatCard icon={<Calendar size={15} className="text-[rgb(var(--text2))]"/>} label="O'z vaqtida" value="31 ta" diff="67%" diffType="up"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
          <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-4">Oylik qarz dinamikasi</div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={debtData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))"/>
              <XAxis dataKey="month" tick={{fontSize:10,fill:"rgb(var(--text3))"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:"rgb(var(--text3))"}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:"rgb(var(--bg2))",border:"1px solid rgb(var(--border))",borderRadius:8,fontSize:11}}/>
              <Line type="monotone" dataKey="debt" stroke="#ef4444" strokeWidth={1.5} dot={{fill:"#ef4444",r:3}}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
          <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-3">Taqsimot</div>
          {[{label:"47+ kun o'tgan",pct:54,color:"bg-red-500"},{label:"21-46 kun",pct:27,color:"bg-amber-500"},{label:"1-20 kun",pct:19,color:"bg-emerald-500"}].map(i=>(
            <div key={i.label} className="mb-2.5">
              <div className="flex justify-between text-[10px] text-[rgb(var(--text2))] mb-1"><span>{i.label}</span><span>{i.pct}%</span></div>
              <div className="h-1.5 bg-[rgb(var(--bg4))] rounded-full overflow-hidden"><div className={`h-full rounded-full ${i.color}`} style={{width:i.pct+"%"}}/></div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 px-4 py-3 border-b border-[rgb(var(--border))]">
          <div className="text-sm font-medium text-[rgb(var(--text))]">Qarzdorlar ro'yxati</div>
          <div className="flex gap-2 flex-wrap sm:ml-auto">
            <SearchBar value={search} onChange={v=>{setSearch(v);setPage(1)}} placeholder="Qidirish..." className="w-44"/>
            {["Barchasi","Muddati o'tgan","Bu oy"].map(f=>(
              <button key={f} onClick={() => {setFilter(f);setPage(1)}}
                className={`text-[10px] px-2.5 py-1 rounded-full border transition-all ${filter===f?"bg-[rgb(var(--text))] text-[rgb(var(--bg))] border-[rgb(var(--text))]":"bg-[rgb(var(--bg3))] text-[rgb(var(--text3))] border-[rgb(var(--border))]"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[560px]">
            <thead><tr className="border-b border-[rgb(var(--border))]">
              {["Do'kon","Qarz summasi","Oxirgi to'lov","Muddat","Progress",""].map(h=>(
                <th key={h} className="text-left text-[rgb(var(--text3))] font-medium px-4 py-3">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {paginated.map(s => (
                <tr key={s.id} className="border-b border-[rgb(var(--border))] hover:bg-[rgb(var(--bg3))] transition-colors group cursor-pointer" onClick={() => setSelectedDebt(s)}>
                  <td className="px-4 py-3 font-medium text-[rgb(var(--text))]">{s.name}</td>
                  <td className="px-4 py-3 font-mono font-medium text-red-400">{formatMoney(s.debt)} so'm</td>
                  <td className="px-4 py-3 font-mono text-[rgb(var(--text2))]">18-may 2025</td>
                  <td className="px-4 py-3"><Badge variant={s.debtDays>30?"red":s.debtDays>10?"amber":"green"}>{s.debtDays} kun</Badge></td>
                  <td className="px-4 py-3 w-28">
                    <div className="text-[10px] text-[rgb(var(--text3))] mb-1">{Math.min(100,s.debtDays*2)}%</div>
                    <div className="h-1 bg-[rgb(var(--bg4))] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${s.debtDays>30?"bg-red-500":s.debtDays>10?"bg-amber-500":"bg-emerald-500"}`} style={{width:Math.min(100,s.debtDays*2)+"%"}}/>
                    </div>
                  </td>
                  <td className="px-4 py-3" onClick={e=>e.stopPropagation()}>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setSmsTarget(s)} title="SMS" className="text-[rgb(var(--text3))] hover:text-blue-400 transition-colors"><MessageSquare size={13}/></button>
                      <button onClick={() => setSelectedDebt(s)} title="Ko'rish" className="text-[rgb(var(--text3))] hover:text-[rgb(var(--text))] transition-colors"><Eye size={13}/></button>
                      <button onClick={() => setPaidTarget(s)} title="To'landi" className="text-[rgb(var(--text3))] hover:text-emerald-400 transition-colors"><Check size={13}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-10 text-sm text-[rgb(var(--text3))]">Hech narsa topilmadi</div>}
        <Pagination page={page} total={filtered.length} perPage={PER_PAGE} onChange={setPage}/>
      </div>

      {/* Detail Modal */}
      <Modal open={!!selectedDebt} onClose={() => setSelectedDebt(null)} title="Qarz tafsiloti">
        {selectedDebt && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[rgb(var(--border))]">
              <div>
                <div className="font-medium text-[rgb(var(--text))]">{selectedDebt.name}</div>
                <div className="text-xs text-[rgb(var(--text3))] mt-0.5">{selectedDebt.address}</div>
              </div>
              <Badge variant={selectedDebt.debtDays>30?"red":selectedDebt.debtDays>10?"amber":"green"}>{selectedDebt.debtDays} kun</Badge>
            </div>
            <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-4 text-center">
              <div className="text-[10px] text-red-500 mb-1">Jami qarz</div>
              <div className="text-2xl font-mono font-medium text-red-400">{formatMoney(selectedDebt.debt)} so'm</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[rgb(var(--text3))] mb-1">Oxirgi to'lov</div>
                <div className="font-medium text-[rgb(var(--text))]">18-may 2025</div>
              </div>
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[rgb(var(--text3))] mb-1">Mas'ul agent</div>
                <div className="font-medium text-[rgb(var(--text))]">{selectedDebt.agent}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button fullWidth onClick={() => { setSmsTarget(selectedDebt); setSelectedDebt(null) }}><MessageSquare size={13}/>SMS yuborish</Button>
              <Button fullWidth variant="primary" onClick={() => { setPaidTarget(selectedDebt); setSelectedDebt(null) }}><Check size={13}/>To'landi</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* SMS Modal */}
      <Modal open={!!smsTarget} onClose={() => setSmsTarget(null)} title="SMS yuborish"
        footer={<><Button onClick={() => setSmsTarget(null)}>Bekor</Button><Button variant="primary" onClick={() => sendSMS(smsTarget)}><Send size={13}/>Yuborish</Button></>}>
        {smsTarget && (
          <div className="space-y-3">
            <div className="text-xs text-[rgb(var(--text2))]">Qabul qiluvchi: <span className="font-medium text-[rgb(var(--text))]">{smsTarget.name}</span></div>
            <div>
              <div className="text-xs font-medium text-[rgb(var(--text2))] mb-2">Shablon tanlash</div>
              <div className="space-y-2">
                {SMS_TEMPLATES.map((t,i) => (
                  <button key={i} onClick={() => setSmsTemplate(i)}
                    className={`w-full text-left text-xs p-3 rounded-xl border transition-all ${smsTemplate===i?"border-[rgb(var(--text2))] bg-[rgb(var(--bg3))]":"border-[rgb(var(--border))] hover:border-[rgb(var(--border2))]"}`}>
                    {smsText(smsTarget, i)}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-[rgb(var(--bg3))] rounded-xl p-3 text-xs text-[rgb(var(--text3))]">
              Yuboriladi: <span className="text-[rgb(var(--text))]">{smsText(smsTarget, smsTemplate)}</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Bulk SMS */}
      <Modal open={smsBulkOpen} onClose={() => setSmsBulkOpen(false)} title="Barchasiga SMS yuborish"
        footer={<><Button onClick={() => setSmsBulkOpen(false)}>Bekor</Button><Button variant="primary" onClick={sendBulkSMS}><Send size={13}/>{filtered.length} ta ga yuborish</Button></>}>
        <div className="space-y-3">
          <div className="bg-amber-950/20 border border-amber-900/30 rounded-xl p-3 text-xs text-amber-400">
            Hozirgi filtr bo'yicha {filtered.length} ta do'konga SMS yuboriladi.
          </div>
          <div>
            <div className="text-xs font-medium text-[rgb(var(--text2))] mb-2">Shablon</div>
            {SMS_TEMPLATES.map((t,i) => (
              <button key={i} onClick={() => setSmsTemplate(i)}
                className={`w-full text-left text-xs p-3 rounded-xl border transition-all mb-2 ${smsTemplate===i?"border-[rgb(var(--text2))] bg-[rgb(var(--bg3))]":"border-[rgb(var(--border))] hover:border-[rgb(var(--border2))]"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Paid confirm */}
      <ConfirmModal
        open={!!paidTarget} onClose={() => setPaidTarget(null)}
        onConfirm={() => markPaid(paidTarget)}
        title="Qarzni to'landi deb belgilash"
        message={`"${paidTarget?.name}" do'konining ${formatMoney(paidTarget?.debt||0)} so'm qarzini to'landi deb belgilaysizmi?`}
      />
    </div>
  )
}
