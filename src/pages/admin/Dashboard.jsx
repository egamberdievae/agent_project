import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { agents, salesData, stores } from '../../data/mock'
import { formatMoney } from '../../lib/utils'
import { MapPin, TrendingUp, Users, Receipt, Store } from 'lucide-react'
import Card, { StatCard } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-lg px-3 py-2 text-xs text-[rgb(var(--text))]">
      <div className="font-medium mb-1">{label}</div>
      {payload.map(p => <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value}</div>)}
    </div>
  )
}

export default function AdminDashboard() {
  const nav = useNavigate()
  const debtStores = stores.filter(s => s.debt > 0).sort((a,b) => b.debt - a.debt)

  return (
    <div className="p-5 space-y-4 animate-fade-up">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={<TrendingUp size={15} className="text-[rgb(var(--text2))]" />} label="Bugungi sotuv" value="247" diff="+18% o'tgan haftadan" diffType="up" />
        <StatCard icon={<Users size={15} className="text-[rgb(var(--text2))]" />} label="Faol agentlar" value="8/12" diff="4 ta offline" diffType="warn" />
        <StatCard icon={<Receipt size={15} className="text-[rgb(var(--text2))]" />} label="Jami qarz" value="84.5M" diff="12 muddati o'tgan" diffType="down" />
        <StatCard icon={<Store size={15} className="text-[rgb(var(--text2))]" />} label="Borilgan do'konlar" value="94/140" diff="67% bajarildi" diffType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Agents */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Agentlar holati</div>
            <button onClick={() => nav('/admin/agents')} className="text-xs text-[rgb(var(--text3))] hover:text-[rgb(var(--text2))]">Barchasi →</button>
          </div>
          <div className="space-y-1">
            {agents.map(a => (
              <div key={a.id} className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-[rgb(var(--bg3))] transition-colors cursor-pointer">
                <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${a.status==='online'?'bg-emerald-400':'bg-amber-400'}`} />
                <div className="w-7 h-7 rounded-full bg-[rgb(var(--bg4))] border border-[rgb(var(--border))] flex items-center justify-center text-[10px] font-medium text-[rgb(var(--text2))] flex-shrink-0">{a.initials}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-[rgb(var(--text))] truncate">{a.name}</div>
                  <div className="text-[10px] text-[rgb(var(--text3))] flex items-center gap-1"><MapPin size={9}/>{a.zone}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-medium font-mono text-[rgb(var(--text))]">{a.sales} ta</div>
                  <div className="text-[10px] text-emerald-400">+{Math.floor(Math.random()*4)+1}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Map */}
        <Card>
          <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-4">Agentlar xaritasi</div>
          <div className="rounded-xl overflow-hidden border border-[rgb(var(--border))]">
            <iframe
              src="https://yandex.uz/map-widget/v1/?ll=69.279737%2C41.299496&z=11&l=map&pt=69.279737,41.299496,pm2rdl~69.220737,41.320496,pm2gnl~69.310737,41.280496,pm2gnl~69.250737,41.310496,pm2gnl"
              width="100%" height="240" style={{border:'none',display:'block'}}
              allowFullScreen title="Agentlar xaritasi" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Sales chart */}
        <Card>
          <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-4">Oylik sotuv dinamikasi</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={salesData} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize:10, fill:'rgb(var(--text3))' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:10, fill:'rgb(var(--text3))' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="sales" fill="rgb(var(--text))" radius={[3,3,0,0]} opacity={0.85} />
              <Bar dataKey="target" fill="rgb(var(--border2))" radius={[3,3,0,0]} opacity={0.5} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Debt list */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Muddati o'tgan qarzlar</div>
            <button onClick={() => nav('/admin/debt')} className="text-xs text-[rgb(var(--text3))] hover:text-[rgb(var(--text2))]">Barchasi →</button>
          </div>
          <div className="space-y-1">
            {debtStores.slice(0,5).map(s => (
              <div key={s.id} className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-[rgb(var(--bg3))] transition-colors cursor-pointer">
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-[rgb(var(--text))] truncate">{s.name}</div>
                  <div className="h-1 bg-[rgb(var(--bg4))] rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full rounded-full bg-red-500 transition-all" style={{ width: Math.min(100, s.debtDays * 2) + '%' }} />
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-mono font-medium text-red-400">{formatMoney(s.debt)}</div>
                  <Badge variant={s.debtDays > 30 ? 'red' : s.debtDays > 10 ? 'amber' : 'green'}>{s.debtDays} kun</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
