import { useState } from "react"
import { stores } from "../../data/mock"
import { formatMoney } from "../../lib/utils"
import Badge from "../../components/ui/Badge"
import { StatCard } from "../../components/ui/Card"
import Modal, { ConfirmModal } from "../../components/ui/Modal"
import { useAppStore } from "../../store/useAppStore"
import { MessageSquare, Check, Eye, AlertCircle, Clock, Send, MapPin } from "lucide-react"

const SMS_TEMPLATES = [
  "Hurmatli mijoz, {amount} so'm qarzingizni to'lash muddati o'tgan.",
  "Eslatma: {amount} so'm qarz. {days} kun oldin muddati o'tgan.",
]

export default function AgentDebt() {
  const addToast = useAppStore(s => s.addToast)
  const debtors = stores.filter(s => s.debt > 0)
  const total = debtors.reduce((a,s) => a+s.debt, 0)
  const [selectedDebt, setSelectedDebt] = useState(null)
  const [smsTarget, setSmsTarget] = useState(null)
  const [smsTemplate, setSmsTemplate] = useState(0)
  const [paidTarget, setPaidTarget] = useState(null)

  const smsText = (store, t) => SMS_TEMPLATES[t]
    .replace("{amount}", formatMoney(store?.debt||0))
    .replace("{days}", store?.debtDays||0)

  return (
    <div className="p-4 lg:p-5 animate-fade-up space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Qarzdorlar</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">Jami {formatMoney(total)} so'm</p>
        </div>
        <button onClick={() => addToast("Barchaga SMS yuborildi","success")}
          className="flex items-center gap-1.5 text-xs px-3 py-2 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-lg font-medium hover:opacity-85 transition-all">
          <MessageSquare size={13}/>SMS yuborish
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={<AlertCircle size={14} className="text-[rgb(var(--text2))]"/>} label="Jami qarz" value={formatMoney(total)} diff="3 ta do'kon" diffType="down"/>
        <StatCard icon={<Clock size={14} className="text-[rgb(var(--text2))]"/>} label="Muddati o'tgan" value="2 ta" diff="Shoshilinch" diffType="down"/>
      </div>

      <div className="space-y-3">
        {debtors.map(s => (
          <div key={s.id} className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4 hover:border-[rgb(var(--border2))] transition-all">
            <div className="flex items-start justify-between mb-2">
              <div className="font-medium text-sm text-[rgb(var(--text))]">{s.name}</div>
              <div className={`text-sm font-medium font-mono ${s.debtDays>10?"text-red-400":s.debtDays>5?"text-amber-400":"text-emerald-400"}`}>
                {formatMoney(s.debt)} so'm
              </div>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] text-[rgb(var(--text3))] flex items-center gap-1">
                <MapPin size={9}/>{s.address}
              </span>
              <Badge variant={s.debtDays>30?"red":s.debtDays>10?"amber":"green"}>{s.debtDays} kun</Badge>
            </div>
            <div className="h-1.5 bg-[rgb(var(--bg4))] rounded-full overflow-hidden mb-3">
              <div className={`h-full rounded-full transition-all ${s.debtDays>30?"bg-red-500":s.debtDays>10?"bg-amber-500":"bg-emerald-500"}`}
                style={{width:Math.min(100,s.debtDays*1.8)+"%"}}/>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setSmsTarget(s)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] hover:text-[rgb(var(--text))] transition-all">
                <MessageSquare size={12}/>SMS
              </button>
              <button onClick={() => setSelectedDebt(s)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg text-xs text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] hover:text-[rgb(var(--text))] transition-all">
                <Eye size={12}/>Ko'rish
              </button>
              <button onClick={() => setPaidTarget(s)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-lg text-xs font-medium hover:opacity-85 transition-all">
                <Check size={12}/>To'landi
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      <Modal open={!!selectedDebt} onClose={() => setSelectedDebt(null)} title="Qarz tafsiloti">
        {selectedDebt && (
          <div className="space-y-4">
            <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-4 text-center">
              <div className="text-[10px] text-red-500 mb-1">Jami qarz</div>
              <div className="text-2xl font-mono font-medium text-red-400">{formatMoney(selectedDebt.debt)} so'm</div>
              <div className="text-[10px] text-red-500 mt-1">{selectedDebt.debtDays} kundan beri</div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[rgb(var(--text3))] mb-1">Do'kon</div>
                <div className="font-medium text-[rgb(var(--text))]">{selectedDebt.name}</div>
              </div>
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[rgb(var(--text3))] mb-1">Manzil</div>
                <div className="font-medium text-[rgb(var(--text))]">{selectedDebt.address}</div>
              </div>
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[rgb(var(--text3))] mb-1">Oxirgi to'lov</div>
                <div className="font-medium text-[rgb(var(--text))]">18-may 2025</div>
              </div>
              <div className="bg-[rgb(var(--bg3))] rounded-xl p-3">
                <div className="text-[rgb(var(--text3))] mb-1">Holat</div>
                <Badge variant={selectedDebt.debtDays>30?"red":selectedDebt.debtDays>10?"amber":"green"}>{selectedDebt.debtDays} kun</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setSmsTarget(selectedDebt); setSelectedDebt(null) }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-xl text-sm text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] transition-all">
                <Send size={13}/>SMS
              </button>
              <button onClick={() => { setPaidTarget(selectedDebt); setSelectedDebt(null) }}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-xl text-sm font-medium hover:opacity-85 transition-all">
                <Check size={13}/>To'landi
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* SMS Modal */}
      <Modal open={!!smsTarget} onClose={() => setSmsTarget(null)} title="SMS yuborish"
        footer={<>
          <button onClick={() => setSmsTarget(null)} className="flex-1 py-2.5 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-xl text-sm text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] transition-all">Bekor</button>
          <button onClick={() => { addToast(`${smsTarget?.name} ga SMS yuborildi!`,"success"); setSmsTarget(null) }}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-xl text-sm font-medium hover:opacity-85 transition-all">
            <Send size={13}/>Yuborish
          </button>
        </>}>
        {smsTarget && (
          <div className="space-y-3">
            <div className="text-xs text-[rgb(var(--text2))]">Kimga: <span className="font-medium text-[rgb(var(--text))]">{smsTarget.name}</span></div>
            {SMS_TEMPLATES.map((t,i) => (
              <button key={i} onClick={() => setSmsTemplate(i)}
                className={`w-full text-left text-xs p-3 rounded-xl border transition-all ${smsTemplate===i?"border-[rgb(var(--text2))] bg-[rgb(var(--bg3))]":"border-[rgb(var(--border))] hover:border-[rgb(var(--border2))]"}`}>
                {smsText(smsTarget, i)}
              </button>
            ))}
          </div>
        )}
      </Modal>

      {/* Paid confirm */}
      <ConfirmModal
        open={!!paidTarget} onClose={() => setPaidTarget(null)}
        onConfirm={() => { addToast(`${paidTarget?.name} to'landi!`,"success"); setPaidTarget(null) }}
        title="To'lovni tasdiqlash"
        message={`"${paidTarget?.name}" do'konining ${formatMoney(paidTarget?.debt||0)} so'm qarzini to'landi deb belgilaysizmi?`}
      />
    </div>
  )
}
