import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../store/useAppStore'
import { todayRoute, salesLog, weeklyData } from '../../data/mock'
import { formatMoney } from '../../lib/utils'
import Card, { StatCard } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { ShoppingCart, Coins, Receipt, CheckSquare, MapPin, Plus, Navigation } from 'lucide-react'

const statusBadge = {
  done: <Badge variant="green">Bajarildi</Badge>,
  current: <Badge variant="blue">Hozirgi</Badge>,
  pending: <Badge variant="gray">Kutilmoqda</Badge>,
  urgent: <Badge variant="red">Shoshilinch</Badge>,
}
const statusNum = {
  done: 'bg-emerald-950/50 text-emerald-400',
  current: 'bg-blue-950/50 text-blue-400',
  pending: 'bg-[rgb(var(--bg4))] text-[rgb(var(--text3))]',
  urgent: 'bg-red-950/50 text-red-400',
}

export default function AgentHome() {
  const nav = useNavigate()
  const user = useAppStore(s => s.user)
  const done = todayRoute.filter(r => r.status==='done').length

  return (
    <div className="p-4 lg:p-5 space-y-4 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-[rgb(var(--text3))]">Xush kelibsiz,</p>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">{user?.name?.split(' ')[0]} 👋</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={() => nav('/agent/new-store')}
            className="flex items-center gap-1.5 text-xs px-3 py-2 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] hover:bg-[rgb(var(--bg4))] transition-all">
            <Plus size={13}/>Do'kon
          </button>
          <button onClick={() => nav('/agent/map')}
            className="flex items-center gap-1.5 text-xs px-3 py-2 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-lg hover:opacity-85 transition-all font-medium">
            <Navigation size={13}/>Marshrut
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-[rgb(var(--text2))]">Kunlik marshrut</span>
          <span className="text-xs font-mono text-[rgb(var(--text))]">{done} / {todayRoute.length}</span>
        </div>
        <div className="h-1.5 bg-[rgb(var(--bg4))] rounded-full overflow-hidden">
          <div className="h-full bg-[rgb(var(--text))] rounded-full transition-all duration-700"
            style={{ width: (done/todayRoute.length*100)+'%' }}/>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard icon={<ShoppingCart size={14} className="text-[rgb(var(--text2))]"/>} label="Bugungi sotuv" value="12" diff="+3 kechagidan" diffType="up"/>
        <StatCard icon={<Coins size={14} className="text-[rgb(var(--text2))]"/>} label="Summa" value="4.2M" diff="+12%" diffType="up"/>
        <StatCard icon={<Receipt size={14} className="text-[rgb(var(--text2))]"/>} label="Qarzdorlar" value="3" diff="yig'ilsin" diffType="warn"/>
        <StatCard icon={<CheckSquare size={14} className="text-[rgb(var(--text2))]"/>} label="Bajarildi" value="50%" diff={`${done} ta do'kon`} diffType="up"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Route list */}
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Bugungi marshrut</div>
            <button onClick={() => nav('/agent/map')} className="text-xs text-[rgb(var(--text3))] hover:text-[rgb(var(--text2))]">Xaritada →</button>
          </div>
          <div className="space-y-1">
            {todayRoute.map((r,i) => (
              <div key={r.id}
                className={`flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-[rgb(var(--bg3))] transition-colors cursor-pointer ${r.status==='current'?'bg-blue-950/20 border border-blue-900/30':''}`}>
                <div className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-mono flex-shrink-0 ${statusNum[r.status]}`}>
                  {r.status==='done' ? '✓' : i+1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-[rgb(var(--text))] truncate">{r.name}</div>
                  <div className="text-[10px] text-[rgb(var(--text3))] flex items-center gap-1 mt-0.5">
                    <MapPin size={9}/>{r.address}
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] text-[rgb(var(--text3))] font-mono">{r.dist}km</span>
                  {statusBadge[r.status]}
                </div>
              </div>
            ))}
            <button onClick={() => nav('/agent/new-store')}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-dashed border-[rgb(var(--border2))] text-xs text-[rgb(var(--text3))] hover:text-[rgb(var(--text2))] hover:border-[rgb(var(--text3))] transition-all mt-1">
              <Plus size={13}/>Yangi do'kon qo'shish
            </button>
          </div>
        </Card>

        {/* Chart + log */}
        <div className="space-y-4">
          <Card>
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-3">Haftalik sotuv</div>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={weeklyData} barSize={18}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))"/>
                <XAxis dataKey="day" tick={{fontSize:9,fill:'rgb(var(--text3))'}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:9,fill:'rgb(var(--text3))'}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{background:'rgb(var(--bg2))',border:'1px solid rgb(var(--border))',borderRadius:8,fontSize:10}}/>
                <Bar dataKey="sales" fill="rgb(var(--text))" radius={[3,3,0,0]} opacity={0.85}/>
              </BarChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-3">Bugungi sotuvlar</div>
            <div className="space-y-1.5">
              {salesLog.map((l,i) => (
                <div key={i} className="flex items-center gap-2.5 py-1.5">
                  <span className="text-[10px] font-mono text-[rgb(var(--text3))] w-9 flex-shrink-0">{l.time}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"/>
                  <span className="text-xs text-[rgb(var(--text))] flex-1 truncate">{l.store} — {l.item}</span>
                  <span className="text-xs font-mono text-[rgb(var(--text))] flex-shrink-0">{formatMoney(l.amount)}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
