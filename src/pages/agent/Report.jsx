import { weeklyData, salesLog } from '../../data/mock'
import { formatMoney } from '../../lib/utils'
import { StatCard } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { useAppStore } from '../../store/useAppStore'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { TrendingUp, Coins, Store, Star, FileSpreadsheet, FileText } from 'lucide-react'

export default function AgentReport() {
  const addToast = useAppStore(s => s.addToast)
  return (
    <div className="p-4 lg:p-5 animate-fade-up space-y-4">
      <div className="flex items-center justify-between">
        <div><h1 className="text-base font-medium text-[rgb(var(--text))]">Hisobot</h1><p className="text-xs text-[rgb(var(--text3))] mt-0.5">4-iyun 2026</p></div>
        <div className="flex gap-2">
          <Button onClick={() => addToast('Excel yuklanmoqda','info')}><FileSpreadsheet size={13}/>Excel</Button>
          <Button variant="primary" onClick={() => addToast('PDF yuklanmoqda','info')}><FileText size={13}/>PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={<TrendingUp size={14} className="text-[rgb(var(--text2))]"/>} label="Bugungi sotuv" value="12" diff="+3" diffType="up"/>
        <StatCard icon={<Coins size={14} className="text-[rgb(var(--text2))]"/>} label="Summa" value="4.2M" diff="+12%" diffType="up"/>
        <StatCard icon={<Store size={14} className="text-[rgb(var(--text2))]"/>} label="Do'konlar" value="7/14" diff="50%" diffType="up"/>
        <StatCard icon={<Star size={14} className="text-[rgb(var(--text2))]"/>} label="Oylik KPI" value="A+" diff="312 ta sotuv" diffType="up"/>
      </div>

      <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
        <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-3">Haftalik sotuv</div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={weeklyData} barSize={22}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))"/>
            <XAxis dataKey="day" tick={{fontSize:10,fill:'rgb(var(--text3))'}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:10,fill:'rgb(var(--text3))'}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{background:'rgb(var(--bg2))',border:'1px solid rgb(var(--border))',borderRadius:8,fontSize:11}}/>
            <Bar dataKey="sales" fill="rgb(var(--text))" radius={[3,3,0,0]} opacity={0.85}/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
        <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-3">Bugungi sotuv logi</div>
        <div className="space-y-2">
          {salesLog.map((l,i) => (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-[rgb(var(--border))] last:border-0">
              <span className="text-[10px] font-mono text-[rgb(var(--text3))] w-10 flex-shrink-0">{l.time}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"/>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-[rgb(var(--text))] truncate">{l.store} — {l.item}</div>
              </div>
              <span className="text-xs font-mono text-[rgb(var(--text))] flex-shrink-0">{formatMoney(l.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
