import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'
import { products, stores, debtors, agents, salesData, formatMoney, getStockStatus } from '../../data/mockData'
import { PageHeader, Badge, Btn, Input, Select, StatCard, Avatar, StatusDot, ProgressBar, Toggle, MapEmbed, EmptyState, Toast } from '../../components/UI'
import { useTheme } from '../../context'
import {
  IconPackage, IconPlus, IconDownload, IconSearch, IconFilter,
  IconBuildingStore, IconReceipt, IconChartBar, IconUsers, IconSettings,
  IconSend, IconEye, IconEdit, IconDots, IconCheck, IconMessage,
  IconFileSpreadsheet, IconFileText, IconTrendingUp, IconCoin,
  IconStar, IconMapPin, IconAlertCircle, IconClock, IconCalendar,
  IconWorld, IconRocket, IconCurrencyDollar, IconPhone, IconX, IconMap2
} from '@tabler/icons-react'

function StockBadge({ stock, max }) {
  const s = getStockStatus(stock, max)
  return (
    <div>
      <div className={`text-[10px] flex items-center gap-1 ${s.color === 'green' ? 'text-green-600 dark:text-green-400' : s.color === 'amber' ? 'text-amber-600 dark:text-amber-400' : 'text-red-500 dark:text-red-400'}`}>
        {stock === 0 ? <IconX size={10}/> : s.color === 'amber' ? '⚠' : '●'} {s.label}
      </div>
      <div className="mt-1 h-1 w-16 bg-gray-100 dark:bg-dark-700 rounded-full overflow-hidden">
        <div className={`h-1 rounded-full ${s.color === 'green' ? 'bg-green-500' : s.color === 'amber' ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${s.pct * 100}%` }} />
      </div>
    </div>
  )
}

// ===== KATALOG =====
export function Katalog() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('Barchasi')
  const [toast, setToast] = useState(null)
  const cats = ['Barchasi', 'Oziq-ovqat', 'Ichimlik', 'Maishiy']
  const filtered = products.filter(p =>
    (cat === 'Barchasi' || p.category === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-enter">
      <PageHeader
        title="Tovarlar katalogi"
        subtitle={`Jami ${products.length} ta tovar · 5 ta kategoriya`}
        actions={<>
          <Btn variant="secondary"><IconDownload size={13} /> Export</Btn>
          <Btn variant="primary" onClick={() => setToast('Tovar qo\'shish oynasi ochildi')}><IconPlus size={13} /> Tovar qo'shish</Btn>
        </>}
      />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <div className="flex items-center gap-2 flex-1 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 rounded-lg px-3 py-2">
          <IconSearch size={14} className="text-gray-400" />
          <input className="flex-1 bg-transparent text-sm text-gray-800 dark:text-dark-100 outline-none placeholder-gray-400 dark:placeholder-dark-500" placeholder="Tovar qidirish..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Btn variant="secondary"><IconFilter size={13} /> Filter</Btn>
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-all
              ${cat === c ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'bg-white dark:bg-dark-900 text-gray-500 dark:text-dark-400 border-gray-200 dark:border-dark-700 hover:border-gray-300 dark:hover:border-dark-600'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map(p => (
          <div key={p.id} className="card hover:border-gray-300 dark:hover:border-dark-600 transition-all hover:-translate-y-0.5 cursor-pointer overflow-hidden">
            <div className="h-20 bg-gray-50 dark:bg-dark-800 flex items-center justify-center border-b border-gray-100 dark:border-dark-700">
              <IconPackage size={32} className="text-gray-200 dark:text-dark-700" />
            </div>
            <div className="p-3">
              <div className="text-xs font-medium text-gray-800 dark:text-dark-100 truncate mb-0.5">{p.name}</div>
              <div className="text-[10px] text-gray-400 dark:text-dark-500 mb-2">{p.category}</div>
              <div className="text-sm font-mono font-medium text-gray-900 dark:text-dark-50 mb-2">{formatMoney(p.price)} so'm</div>
              <StockBadge stock={p.stock} max={p.maxStock} />
              {p.stock > 0 && (
                <button onClick={() => setToast(`${p.name} buyurtma qo'shildi`)}
                  className="mt-3 w-full text-[11px] py-1.5 rounded-lg bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-gray-600 dark:text-dark-300 hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 hover:border-gray-900 dark:hover:border-white transition-all flex items-center justify-center gap-1">
                  <IconPlus size={11} /> Qo'shish
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ===== DO'KONLAR =====
export function Dokonlar() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('Barchasi')
  const [toast, setToast] = useState(null)
  const filters = ['Barchasi', 'Faol', 'Qarzli', 'Kam tashrif']
  const statusMap = { active: { label: 'Faol', v: 'green' }, debt: { label: 'Qarzli', v: 'red' }, low_visit: { label: 'Kam tashrif', v: 'amber' } }

  const filtered = stores.filter(s =>
    (filter === 'Barchasi' ||
      (filter === 'Faol' && s.status === 'active') ||
      (filter === 'Qarzli' && s.status === 'debt') ||
      (filter === 'Kam tashrif' && s.status === 'low_visit')) &&
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-enter">
      <PageHeader
        title="Do'konlar"
        subtitle={`Jami ${stores.length} ta do'kon`}
        actions={<>
          <Btn variant="secondary"><IconMap2 size={13} /> Xaritada</Btn>
          <Btn variant="primary" onClick={() => setToast("Yangi do"kon qo'shish oynasi ochildi")}><IconPlus size={13} /> Qo"shish</Btn>
        </>}
      />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="flex flex-col sm:flex-row gap-2 mb-3">
        <div className="flex items-center gap-2 flex-1 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 rounded-lg px-3 py-2">
          <IconSearch size={14} className="text-gray-400" />
          <input className="flex-1 bg-transparent text-sm text-gray-800 dark:text-dark-100 outline-none placeholder-gray-400" placeholder="Do'kon nomi yoki manzil..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div className="flex gap-2 mb-4 flex-wrap">
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-all
              ${filter === f ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'bg-white dark:bg-dark-900 text-gray-500 dark:text-dark-400 border-gray-200 dark:border-dark-700 hover:border-gray-300'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-dark-700">
          <span className="text-sm font-medium text-gray-800 dark:text-dark-100">Do'konlar ro'yxati</span>
          <Btn variant="secondary" size="xs"><IconDownload size={12} /> Export</Btn>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 dark:border-dark-700">
                {["Do'kon nomi", 'Manzil', 'Agent', 'Oxirgi tashrif', 'Sotuv (oy)', 'Holat', ''].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-[10px] font-semibold text-gray-400 dark:text-dark-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => {
                const st = statusMap[s.status] || { label: s.status, v: 'gray' }
                const agent = agents.find(a => a.id === s.agentId)
                return (
                  <tr key={s.id} className="table-row border-b border-gray-50 dark:border-dark-800 last:border-0 group">
                    <td className="px-4 py-3 font-medium text-gray-800 dark:text-dark-100">{s.name}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-dark-400">{s.address}</td>
                    <td className="px-4 py-3 text-gray-500 dark:text-dark-400">{agent ? agent.name.split(' ')[0][0] + '. ' + agent.name.split(' ')[1] : '—'}</td>
                    <td className="px-4 py-3 font-mono text-gray-500 dark:text-dark-400">{s.lastVisit}</td>
                    <td className="px-4 py-3 font-mono font-medium text-gray-700 dark:text-dark-200">{formatMoney(s.monthlySales)}</td>
                    <td className="px-4 py-3"><Badge variant={st.v}>{st.label}</Badge></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-gray-400 hover:text-gray-700 dark:hover:text-dark-200 transition-colors"><IconEye size={14} /></button>
                        <button onClick={() => setToast(`${s.name} tahrirlash oynasi ochildi`)} className="text-gray-400 hover:text-gray-700 dark:hover:text-dark-200 transition-colors"><IconEdit size={14} /></button>
                        <button className="text-gray-400 hover:text-gray-700 dark:hover:text-dark-200 transition-colors"><IconDots size={14} /></button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ===== QARZDORLAR =====
export function Qarzdorlar() {
  const { dark } = useTheme()
  const [toast, setToast] = useState(null)
  const [filter, setFilter] = useState('Barchasi')
  const total = debtors.reduce((a, b) => a + b.amount, 0)
  const overdue = debtors.filter(d => d.daysOverdue > 0)
  const textColor = dark ? '#555' : '#9ca3af'
  const axisColor = dark ? '#2a2a2a' : '#e5e7eb'

  const pieData = [
    { name: '47+ kun', value: 45.2, color: '#ef4444' },
    { name: '21–46 kun', value: 22.8, color: '#f59e0b' },
    { name: '1–20 kun', value: 16.5, color: '#22c55e' },
  ]
  const lineData = [42, 58, 51, 67, 74, 84.5].map((v, i) => ({ name: salesData.monthLabels[i], qarz: v }))

  return (
    <div className="page-enter">
      <PageHeader
        title="Qarzdorlar"
        subtitle={`Jami ${formatMoney(total)} so'm`}
        actions={<>
          <Btn variant="secondary" onClick={() => setToast('SMS yuborildi')}><IconSend size={13} /> SMS yuborish</Btn>
          <Btn variant="primary"><IconDownload size={13} /> Export</Btn>
        </>}
      />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <StatCard icon={IconAlertCircle} label="Jami qarz" value={formatMoney(total)} diff="↑ +12% o'tgan oy" diffType="down" color="text-red-500" />
        <StatCard icon={IconClock} label="Muddati o'tgan" value={`${overdue.length} ta`} diff={`${formatMoney(overdue.reduce((a,b)=>a+b.amount,0))}`} diffType="down" />
        <StatCard icon={IconCheck} label="Bu oyda to'langan" value="28.3M" diff="↑ +8 ta do'kon" diffType="up" />
        <StatCard icon={IconCalendar} label="O'z vaqtida" value="31 ta" diff="67% bajarildi" diffType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className="card p-4">
          <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-3">Oylik qarz dinamikasi</div>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke={axisColor} strokeWidth={0.5} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: dark ? '#141414' : '#fff', border: `1px solid ${dark ? '#2a2a2a' : '#e5e7eb'}`, borderRadius: 8, fontSize: 11 }} />
              <Line type="monotone" dataKey="qarz" stroke="#ef4444" strokeWidth={1.5} dot={{ r: 3, fill: '#ef4444' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-4">
          <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-3">Qarz taqsimoti</div>
          <div className="flex items-center gap-4">
            <PieChart width={120} height={120}>
              <Pie data={pieData} cx={55} cy={55} innerRadius={30} outerRadius={50} dataKey="value" strokeWidth={0}>
                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
            </PieChart>
            <div className="space-y-2">
              {pieData.map((e, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: e.color }} />
                  <span className="text-xs text-gray-600 dark:text-dark-300">{e.name}</span>
                  <span className="text-xs font-mono font-medium text-gray-800 dark:text-dark-100 ml-auto">{e.value}M</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-dark-700">
          <span className="text-sm font-medium text-gray-800 dark:text-dark-100">Qarzdorlar ro'yxati</span>
          <div className="flex gap-1.5">
            {['Barchasi", "Muddati o'tgan", "Bu oy'].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-2.5 py-1 rounded-full text-[10px] font-medium border transition-all ${filter === f ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'text-gray-400 border-gray-200 dark:border-dark-600 hover:border-gray-300'}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 dark:border-dark-700">
                {["Do'kon", 'Qarz summasi", "Oxirgi to'lov", "Muddat', 'Progress', ''].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-[10px] font-semibold text-gray-400 dark:text-dark-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {debtors.map(d => (
                <tr key={d.id} className="table-row border-b border-gray-50 dark:border-dark-800 last:border-0 group">
                  <td className="px-4 py-3 font-medium text-gray-800 dark:text-dark-100">{d.storeName}</td>
                  <td className="px-4 py-3 font-mono font-medium text-red-500 dark:text-red-400">{d.amount.toLocaleString()} so'm</td>
                  <td className="px-4 py-3 font-mono text-gray-500 dark:text-dark-400">{d.lastPayment}</td>
                  <td className="px-4 py-3">
                    <Badge variant={d.daysOverdue > 30 ? 'red' : d.daysOverdue > 0 ? 'amber' : 'green'}>
                      {d.daysOverdue > 0 ? `${d.daysOverdue} kun o'tgan` : `${Math.abs(d.daysOverdue)} kun qoldi`}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 min-w-[100px]">
                    <div className="text-[10px] text-gray-400 mb-1">{d.progress}%</div>
                    <ProgressBar value={d.progress} color={d.daysOverdue > 30 ? 'red' : d.daysOverdue > 0 ? 'amber' : 'green'} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => setToast('SMS yuborildi')} className="text-gray-400 hover:text-blue-500 transition-colors"><IconMessage size={14} /></button>
                      <button className="text-gray-400 hover:text-gray-700 dark:hover:text-dark-200 transition-colors"><IconEye size={14} /></button>
                      <button onClick={() => setToast(`${d.storeName} to'ladi deb belgilandi`)} className="text-gray-400 hover:text-green-500 transition-colors"><IconCheck size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// ===== HISOBOT =====
export function Hisobot() {
  const { dark } = useTheme()
  const textColor = dark ? '#555' : '#9ca3af'
  const axisColor = dark ? '#2a2a2a' : '#e5e7eb'
  const barColor = dark ? '#e0e0e0' : '#111827'

  const weekData = salesData.weekly.map((v, i) => ({ name: salesData.weekLabels[i], sotuv: v }))
  const yearData = salesData.monthly.map((v, i) => ({ name: salesData.monthLabels[i], sotuv: v, maqsad: 1800 + i * 150 }))

  return (
    <div className="page-enter">
      <PageHeader
        title="Hisobot va analitika"
        subtitle="Iyun 2026"
        actions={<>
          <Btn variant="secondary"><IconFileSpreadsheet size={13} /> Excel</Btn>
          <Btn variant="primary"><IconFileText size={13} /> PDF</Btn>
        </>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <StatCard icon={IconTrendingUp} label="Oylik sotuv" value="2,847" diff="↑ +23%" diffType="up" />
        <StatCard icon={IconCoin} label="Daromad" value="148M" diff="↑ +18%" diffType="up" />
        <StatCard icon={IconStar} label="Eng yaxshi agent" value="B. Usmonov" diff="312 ta sotuv" diffType="up" />
        <StatCard icon={IconBuildingStore} label="Top do'kon" value="Baraka SM" diff="12.4M so'm" diffType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div className="card p-4">
          <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-3">Agent KPI — iyun 2026</div>
          <div className="space-y-2">
            {agents.map((a, i) => (
              <div key={a.id} className="flex items-center gap-2.5 py-1.5">
                <span className="text-[10px] font-mono text-gray-400 w-5">0{i + 1}</span>
                <Avatar initials={a.avatar} size="xs" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-gray-700 dark:text-dark-200 truncate">{a.name}</div>
                  <div className="text-[10px] text-gray-400 dark:text-dark-500">{a.zone}</div>
                </div>
                <span className="font-mono text-xs font-medium text-gray-800 dark:text-dark-100">{a.monthlySales}</span>
                <Badge variant={a.kpi.startsWith('A') ? 'green' : 'amber'}>{a.kpi}</Badge>
              </div>
            ))}
          </div>
        </div>
        <div className="card p-4">
          <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-3">Haftalik sotuv</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weekData} barSize={20}>
              <CartesianGrid vertical={false} stroke={axisColor} strokeWidth={0.5} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: dark ? '#141414' : '#fff', border: `1px solid ${dark ? '#2a2a2a' : '#e5e7eb'}`, borderRadius: 8, fontSize: 11 }} />
              <Bar dataKey="sotuv" fill={barColor} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider">Yillik dinamika</div>
          <span className="text-[10px] font-mono text-gray-400">2026</span>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={yearData}>
            <CartesianGrid strokeDasharray="3 3" stroke={axisColor} strokeWidth={0.5} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: dark ? '#141414' : '#fff', border: `1px solid ${dark ? '#2a2a2a' : '#e5e7eb'}`, borderRadius: 8, fontSize: 11 }} />
            <Line type="monotone" dataKey="sotuv" stroke={dark ? '#f0f0f0' : '#111827'} strokeWidth={1.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="maqsad" stroke={dark ? '#2a2a2a' : '#d1d5db'} strokeWidth={1} strokeDasharray="4 4" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// ===== AGENTLAR =====
export function Agentlar() {
  const [toast, setToast] = useState(null)
  return (
    <div className="page-enter">
      <PageHeader title="Agentlar" subtitle="Jami 12 ta agent" actions={
        <Btn variant="primary" onClick={() => setToast('Agent qo\'shish oynasi ochildi')}><IconPlus size={13} /> Agent qo'shish</Btn>
      } />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <div className="card overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-gray-100 dark:border-dark-700">
              {['Agent', 'Hudud", "Do'konlar", "Bugun', 'Oylik', 'KPI', 'Holat', ''].map(h => (
                <th key={h} className="text-left px-4 py-2.5 text-[10px] font-semibold text-gray-400 dark:text-dark-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {agents.map(a => (
              <tr key={a.id} className="table-row border-b border-gray-50 dark:border-dark-800 last:border-0 group">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar initials={a.avatar} size="sm" />
                    <div>
                      <div className="font-medium text-gray-800 dark:text-dark-100">{a.name}</div>
                      <div className="text-[10px] text-gray-400 dark:text-dark-500">{a.name.split(' ')[0].toLowerCase()}@saletrack.uz</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500 dark:text-dark-400">{a.zone}</td>
                <td className="px-4 py-3 font-mono text-gray-600 dark:text-dark-300">{a.stores} ta</td>
                <td className="px-4 py-3 font-mono font-medium text-gray-700 dark:text-dark-200">{a.todaySales} ta</td>
                <td className="px-4 py-3 font-mono text-gray-600 dark:text-dark-300">{a.monthlySales} ta</td>
                <td className="px-4 py-3"><Badge variant={a.kpi.startsWith('A') ? 'green' : 'amber'}>{a.kpi}</Badge></td>
                <td className="px-4 py-3"><div className="flex items-center gap-1.5"><StatusDot status={a.status} /><span className="text-gray-500 dark:text-dark-400 capitalize">{a.status}</span></div></td>
                <td className="px-4 py-3"><div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-gray-400 hover:text-gray-700 dark:hover:text-dark-200"><IconEye size={14} /></button>
                  <button onClick={() => setToast(`${a.name} tahrirlash oynasi ochildi`)} className="text-gray-400 hover:text-gray-700 dark:hover:text-dark-200"><IconEdit size={14} /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ===== SOZLAMALAR =====
export function Sozlamalar() {
  const [toggles, setToggles] = useState({ sms: true, telegram: true, email: false, gps: true, push: false })
  const [toast, setToast] = useState(null)
  const toggle = (k) => setToggles(t => ({ ...t, [k]: !t[k] }))

  return (
    <div className="page-enter">
      <PageHeader title="Sozlamalar" actions={<Btn variant="primary" onClick={() => setToast('Saqlandi!')}><IconCheck size={13} /> Saqlash</Btn>} />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4">Kompaniya ma'lumotlari</div>
          <div className="space-y-3">
            <Input label="Kompaniya nomi" value="Baraka Trade LLC" onChange={() => {}} />
            <Input label="Telefon" value="+998 71 123 45 67" onChange={() => {}} />
            <Input label="Manzil" value="Toshkent, Yunusobod" onChange={() => {}} />
            <Input label="Email" type="email" value="info@baraka.uz" onChange={() => {}} />
          </div>
        </div>
        <div className="card p-5">
          <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4">Bildirishnomalar</div>
          <div className="space-y-1">
            {[
              { key: 'sms', label: 'SMS eslatmalar', sub: 'Qarzdorlarga avtomatik' },
              { key: 'telegram', label: 'Telegram bot', sub: 'Kunlik hisobot' },
              { key: 'email', label: 'Email hisobot', sub: 'Haftalik PDF' },
              { key: 'gps', label: 'GPS tracking', sub: 'Real-time joylashuv' },
              { key: 'push', label: 'Push notification', sub: 'Brauzer bildirishnomasi' },
            ].map(({ key, label, sub }) => (
              <div key={key} className="flex items-center justify-between py-2.5 border-b border-gray-50 dark:border-dark-800 last:border-0">
                <div>
                  <div className="text-sm text-gray-700 dark:text-dark-200">{label}</div>
                  <div className="text-[10px] text-gray-400 dark:text-dark-500 mt-0.5">{sub}</div>
                </div>
                <Toggle checked={toggles[key]} onChange={() => toggle(key)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ===== LANDING =====
export function Landing() {
  return (
    <div className="page-enter max-w-4xl">
      <PageHeader title="Landing page" subtitle="Mijozlarga taqdimot sayti" actions={
        <Btn variant="primary"><IconWorld size={13} /> Publish</Btn>
      } />

      {/* Hero */}
      <div className="card p-8 mb-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-900 dark:to-dark-800">
        <div className="inline-flex items-center gap-2 text-[11px] text-gray-400 dark:text-dark-500 border border-gray-200 dark:border-dark-600 px-3 py-1 rounded-full mb-4 font-mono">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Sotuv agentlari uchun platforma
        </div>
        <h1 className="text-3xl font-light text-gray-900 dark:text-dark-50 mb-3 leading-tight">
          Savdoni <strong className="font-medium">nazorat qil</strong>,<br />
          <span className="text-gray-400 dark:text-dark-500">natijani ko'r</span>
        </h1>
        <p className="text-sm text-gray-500 dark:text-dark-400 max-w-md mb-6 leading-relaxed">
          Agentlaringiz qayerda ekanligini bilasizmi? Qancha qarz borligini? Omborda nima qolganini? SaleTrack bilan barcha ma'lumot real-time.
        </p>
        <div className="flex gap-3 flex-wrap">
          <button className="btn-primary px-5 py-2.5 text-sm rounded-xl">Bepul 14 kun sinab ko'ring</button>
          <button className="btn-secondary px-5 py-2.5 text-sm rounded-xl">Demo ko'rish</button>
        </div>
        <div className="grid grid-cols-3 gap-1 mt-6 max-w-xs">
          {[{ v: '500+', l: 'Kompaniya' }, { v: '12K+', l: 'Agent' }, { v: '98%', l: 'Mamnunlik' }].map(s => (
            <div key={s.l} className="card p-3 text-center">
              <div className="text-lg font-mono font-medium text-gray-900 dark:text-dark-50">{s.v}</div>
              <div className="text-[10px] text-gray-400 mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
        {[
          { icon: IconMap2, title: 'Real-time xarita', desc: 'Barcha agentlarni bir xaritada ko\'ring' },
          { icon: IconPackage, title: 'Tovar katalogi', desc: 'Omborni nazorat qiling, agent ko\'rsatsin' },
          { icon: IconReceipt, title: 'Qarz nazorati', desc: 'Avtomatik eslatma va SMS yuborish' },
          { icon: IconChartBar, title: 'Analitika', desc: 'Sotuv hisoboti, agent KPI, export' },
          { icon: IconPhone, title: 'Mobil ilova', desc: 'Agent telefonda ishlaydi, offline ham' },
          { icon: IconSend, title: 'Telegram bot', desc: 'Kunlik hisobot to\'g\'ridan-to\'g\'ri' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card p-4 hover:border-gray-300 dark:hover:border-dark-600 transition-all">
            <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-dark-800 flex items-center justify-center mb-3">
              <Icon size={16} className="text-gray-500 dark:text-dark-400" />
            </div>
            <div className="text-sm font-medium text-gray-800 dark:text-dark-100 mb-1">{title}</div>
            <div className="text-xs text-gray-400 dark:text-dark-500 leading-relaxed">{desc}</div>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {[
          { name: 'Starter', price: '$49', desc: 'Kichik kompaniyalar uchun', feats: ['5 ta agent', 'Xarita + marshrut', '500 ta tovar katalog', 'Asosiy hisobot'], popular: false },
          { name: "Pro', price: "$99', desc: "O'sib borayotgan kompaniyalar", feats: ['20 ta agent', 'Real-time GPS', 'Cheksiz katalog', 'Qarz + SMS', 'Telegram bot', 'KPI analitika'], popular: true },
          { name: 'Enterprise', price: '$199', desc: 'Yirik kompaniyalar uchun', feats: ['Cheksiz agentlar', 'API integratsiya', 'White-label', 'Dedicated server', '24/7 qo\'llab'], popular: false },
        ].map(p => (
          <div key={p.name} className={`card p-5 relative ${p.popular ? 'ring-1 ring-gray-300 dark:ring-dark-500' : ''}`}>
            {p.popular && <span className="absolute top-3 right-3 text-[9px] font-mono px-2 py-0.5 bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded text-gray-500 dark:text-dark-400">Mashhur</span>}
            <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2 font-mono">{p.name}</div>
            <div className="text-3xl font-mono font-light text-gray-900 dark:text-dark-50 mb-1">{p.price} <span className="text-sm text-gray-400">/ oy</span></div>
            <div className="text-xs text-gray-400 mb-4 leading-relaxed">{p.desc}</div>
            <div className="h-px bg-gray-100 dark:bg-dark-700 mb-4" />
            <div className="space-y-2 mb-5">
              {p.feats.map(f => (
                <div key={f} className="flex items-center gap-2 text-xs text-gray-600 dark:text-dark-300">
                  <IconCheck size={12} className="text-green-500 flex-shrink-0" /> {f}
                </div>
              ))}
            </div>
            <button className={`w-full py-2 rounded-lg text-xs font-medium transition-all ${p.popular ? 'btn-primary' : 'btn-secondary'}`}>
              {p.popular ? 'Boshlash' : "Bog'lanish"}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
