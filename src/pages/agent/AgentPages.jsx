import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context'
import { Logo, ThemeToggle, Avatar, StatusDot, Badge, StatCard, ProgressBar, Btn, PageHeader, Input, Select, Toggle, Toast, MapEmbed } from '../../components/UI'
import { products, debtors, todayRoute, salesLog, salesData, formatMoney, getStockStatus } from '../../data/mockData'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useTheme } from '../../context'
import {
  IconHome, IconMap2, IconPackage, IconReceipt, IconChartBar,
  IconPlus, IconBell, IconLogout, IconSearch, IconNavigation,
  IconCheck, IconMessage, IconMapPin, IconClock, IconRoad,
  IconX, IconCamera, IconCalendar, IconTag, IconPhone, IconInfoCircle,
  IconSettings, IconAlertTriangle, IconTrendingUp, IconShoppingCart,
  IconCoin, IconBuildingStore, IconStar, IconFileText, IconDownload
} from '@tabler/icons-react'

const navItems = [
  { path: '/agent', label: 'Bosh', icon: IconHome },
  { path: '/agent/map', label: 'Xarita', icon: IconMap2 },
  { path: '/agent/catalog', label: 'Katalog', icon: IconPackage },
  { path: '/agent/debt', label: 'Qarzlar', icon: IconReceipt, badge: 3 },
  { path: '/agent/report', label: 'Hisobot', icon: IconChartBar },
  { path: '/agent/new-store', label: "Qo'shish", icon: IconPlus },
]

export function AgentLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const currentLabel = navItems.find(i => i.path === location.pathname)?.label || 'Bosh'

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950 flex flex-col lg:flex-row">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-[200px] bg-white dark:bg-dark-900 border-r border-gray-200 dark:border-dark-700 flex-col flex-shrink-0 h-screen sticky top-0">
        <div className="px-4 py-4 border-b border-gray-100 dark:border-dark-700"><Logo /></div>
        {user && (
          <div className="flex items-center gap-2.5 px-4 py-3 border-b border-gray-100 dark:border-dark-700">
            <Avatar initials={user.avatar} size="sm" />
            <div className="min-w-0">
              <div className="text-xs font-medium text-gray-800 dark:text-dark-100 truncate">{user.name}</div>
              <div className="flex items-center gap-1 mt-0.5"><StatusDot status="online" /><span className="text-[10px] text-gray-400">Online</span></div>
            </div>
          </div>
        )}
        <div className="flex-1 p-2 overflow-y-auto">
          {navItems.map(({ path, label, icon: Icon, badge }) => (
            <div key={path} onClick={() => navigate(path)}
              className={`sidebar-item mb-0.5 ${location.pathname === path ? 'active' : ''}`}>
              <Icon size={16} className="flex-shrink-0" />
              <span className="flex-1 text-[13px]">{label}</span>
              {badge && <span className="text-[9px] font-mono bg-red-500 text-white px-1.5 py-0.5 rounded-full">{badge}</span>}
            </div>
          ))}
        </div>
        <div className="p-2 border-t border-gray-100 dark:border-dark-700">
          <div onClick={() => { logout(); navigate('/login') }}
            className="sidebar-item text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20">
            <IconLogout size={16} /><span className="text-[13px]">Chiqish</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-12 bg-white dark:bg-dark-900 border-b border-gray-200 dark:border-dark-700 flex items-center px-4 gap-3 sticky top-0 z-10">
          <span className="text-sm font-medium text-gray-800 dark:text-dark-100">{currentLabel}</span>
          <span className="text-xs text-gray-400 dark:text-dark-500 hidden sm:block">4-iyun 2026</span>
          <div className="flex-1" />
          <button className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-gray-500 dark:text-dark-400">
            <IconBell size={15} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white dark:border-dark-900" />
          </button>
          <ThemeToggle />
          {user && <Avatar initials={user.avatar} size="sm" />}
        </header>

        <main className="flex-1 p-4 pb-20 lg:pb-4 overflow-y-auto">
          <Outlet />
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-900 border-t border-gray-200 dark:border-dark-700 flex z-20">
          {navItems.map(({ path, label, icon: Icon, badge }) => (
            <div key={path} onClick={() => navigate(path)}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2 cursor-pointer relative
                ${location.pathname === path ? 'text-gray-900 dark:text-dark-50' : 'text-gray-400 dark:text-dark-600'}`}>
              <Icon size={20} />
              <span className="text-[9px] font-medium">{label}</span>
              {badge && <span className="absolute top-1.5 right-[calc(50%-16px)] text-[8px] bg-red-500 text-white px-1 rounded-full font-mono">{badge}</span>}
            </div>
          ))}
        </nav>
      </div>
    </div>
  )
}

// ===== HOME =====
export function AgentHome() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const firstName = user?.name?.split(' ')[0] || 'Agent'

  const statusConfig = {
    done: { label: 'Bajarildi', variant: 'green', numClass: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400' },
    current: { label: 'Hozirgi', variant: 'blue', numClass: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' },
    pending: { label: 'Kutilmoqda', variant: 'gray', numClass: 'bg-gray-100 dark:bg-dark-700 text-gray-500 dark:text-dark-400' },
    urgent: { label: 'Shoshilinch', variant: 'red', numClass: 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400' },
  }

  return (
    <div className="page-enter max-w-2xl lg:max-w-none">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs text-gray-400 dark:text-dark-500">Xush kelibsiz,</div>
          <div className="text-lg font-medium text-gray-900 dark:text-dark-50">{firstName}!</div>
        </div>
        <span className="text-xs font-mono text-gray-400 dark:text-dark-500 bg-gray-100 dark:bg-dark-800 px-2.5 py-1 rounded-full">04.06.26</span>
      </div>

      <div className="card p-3 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 dark:text-dark-400">Kunlik marshrut</span>
          <span className="text-xs font-mono font-medium text-gray-800 dark:text-dark-100">7 / 14</span>
        </div>
        <ProgressBar value={50} />
      </div>

      <div className="grid grid-cols-2 gap-2.5 mb-4">
        <StatCard icon={IconShoppingCart} label="Bugungi sotuv" value="12" diff="↑ +3 kecha" diffType="up" />
        <StatCard icon={IconCoin} label="Sotuv summasi" value="4.2M" diff="↑ +12%" diffType="up" />
        <StatCard icon={IconReceipt} label="Qarzdorlar" value="3" diff="yig'ilsin" diffType="warn" />
        <StatCard icon={IconCheck} label="Bajarildi" value="50%" diff="7 ta do'kon" diffType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider">Bugungi marshrut</span>
            <button onClick={() => navigate('/agent/map')} className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-dark-300">Xaritada →</button>
          </div>
          <div className="space-y-1">
            {todayRoute.map((s, i) => {
              const cfg = statusConfig[s.status]
              return (
                <div key={s.storeId} className="flex items-center gap-2.5 py-2 px-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors cursor-pointer">
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center text-[9px] font-mono flex-shrink-0 ${cfg.numClass}`}>
                    {s.status === 'done' ? <IconCheck size={10} /> : i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-gray-800 dark:text-dark-100 truncate">{s.storeName}</div>
                    <div className="text-[10px] text-gray-400 dark:text-dark-500 flex items-center gap-1 mt-0.5"><IconMapPin size={9} />{s.address}</div>
                  </div>
                  <Badge variant={cfg.variant}>{cfg.label}</Badge>
                </div>
              )
            })}
            <div onClick={() => navigate('/agent/new-store')}
              className="flex items-center justify-center gap-2 py-2.5 px-2 rounded-lg border border-dashed border-gray-200 dark:border-dark-700 text-gray-400 dark:text-dark-500 text-xs cursor-pointer hover:border-gray-300 dark:hover:border-dark-600 transition-colors mt-1">
              <IconPlus size={13} /> Yangi do'kon qo'shish
            </div>
          </div>
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider">Bugungi sotuvlar</span>
          </div>
          <div className="space-y-2">
            {salesLog.map((l, i) => (
              <div key={i} className="flex items-center gap-2.5 p-2.5 bg-gray-50 dark:bg-dark-800 rounded-lg">
                <span className="text-[10px] font-mono text-gray-400 dark:text-dark-500 flex-shrink-0 w-9">{l.time}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                <div className="flex-1 text-xs text-gray-700 dark:text-dark-200 truncate">{l.store} — {l.item}</div>
                <span className="text-xs font-mono font-medium text-gray-800 dark:text-dark-100">{formatMoney(l.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ===== MAP =====
export function AgentMap() {
  const statusConfig = {
    done: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800/40',
    current: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800/40',
    pending: 'bg-gray-100 dark:bg-dark-700 text-gray-500 dark:text-dark-400 border-gray-200 dark:border-dark-600',
    urgent: 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/40',
  }

  return (
    <div className="page-enter">
      <PageHeader title="Xarita" subtitle="14 ta nuqta · 7 ta bajarildi"
        actions={<Btn variant="primary"><IconNavigation size={13} /> Navigatsiya</Btn>} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-dark-700">
            <iframe src="https://yandex.uz/map-widget/v1/?ll=69.279737%2C41.299496&z=12&l=map&pt=69.279737,41.299496,pm2rdl~69.220737,41.320496,pm2gnl~69.310737,41.280496,pm2gnl~69.250737,41.310496,pm2gnl~69.295737,41.260496,pm2gnl"
              width="100%" height="380" style={{ display: 'block', border: 'none' }} allowFullScreen title="map" />
          </div>
        </div>
        <div className="space-y-3">
          <div className="card p-4">
            <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Keyingi nuqta</div>
            <div className="text-sm font-medium text-gray-900 dark:text-dark-50 mb-1">Fresh Bozor</div>
            <div className="text-xs text-gray-400 flex items-center gap-1 mb-3"><IconMapPin size={11} />Sergeli, 18-kvartal</div>
            <div className="flex gap-2 mb-3">
              <div className="flex items-center gap-1.5 text-xs bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700 px-2.5 py-1.5 rounded-lg">
                <IconRoad size={12} className="text-gray-400" /> 2.4 km
              </div>
              <div className="flex items-center gap-1.5 text-xs bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700 px-2.5 py-1.5 rounded-lg">
                <IconClock size={12} className="text-gray-400" /> ~8 min
              </div>
              <div className="flex items-center gap-1.5 text-xs bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/40 px-2.5 py-1.5 rounded-lg text-red-500">
                <IconReceipt size={12} /> Qarz
              </div>
            </div>
            <button className="w-full btn-primary py-2 rounded-lg text-xs flex items-center justify-center gap-1.5">
              <IconNavigation size={13} /> Marshrut boshlash
            </button>
          </div>
          <div className="card p-4">
            <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">Barcha to'xtashlar</div>
            <div className="space-y-1">
              {todayRoute.map((s, i) => (
                <div key={s.storeId} className={`flex items-center gap-2 py-2 px-2 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-mono border flex-shrink-0 ${statusConfig[s.status]}`}>
                    {s.status === 'done' ? <IconCheck size={9} /> : i + 1}
                  </div>
                  <div className="flex-1 text-xs text-gray-700 dark:text-dark-200 truncate">{s.storeName}</div>
                  <span className="text-[10px] font-mono text-gray-400">{s.distance}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ===== CATALOG =====
export function AgentCatalog() {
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
      <PageHeader title="Katalog" subtitle={`${products.length} ta tovar`} />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <div className="flex items-center gap-2 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 rounded-lg px-3 py-2 mb-3">
        <IconSearch size={14} className="text-gray-400" />
        <input className="flex-1 bg-transparent text-sm text-gray-800 dark:text-dark-100 outline-none placeholder-gray-400" placeholder="Tovar qidirish..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="flex gap-2 mb-4 flex-wrap">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-all
              ${cat === c ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'bg-white dark:bg-dark-900 text-gray-500 dark:text-dark-400 border-gray-200 dark:border-dark-700'}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {filtered.map(p => {
          const s = getStockStatus(p.stock, p.maxStock)
          return (
            <div key={p.id} className={`card overflow-hidden hover:border-gray-300 dark:hover:border-dark-600 transition-all ${p.stock === 0 ? 'opacity-50' : ''}`}>
              <div className="h-16 bg-gray-50 dark:bg-dark-800 flex items-center justify-center border-b border-gray-100 dark:border-dark-700">
                <IconPackage size={28} className="text-gray-200 dark:text-dark-700" />
              </div>
              <div className="p-3">
                <div className="text-xs font-medium text-gray-800 dark:text-dark-100 truncate mb-0.5">{p.name}</div>
                <div className="text-[10px] text-gray-400 mb-2">{p.category}</div>
                <div className="text-sm font-mono font-medium text-gray-900 dark:text-dark-50 mb-1">{formatMoney(p.price)}</div>
                <div className={`text-[10px] mb-1 ${s.color === 'green' ? 'text-green-600 dark:text-green-400' : s.color === 'amber' ? 'text-amber-600 dark:text-amber-400' : 'text-red-500'}`}>
                  {s.label === 'Tugagan' ? '✕ Tugagan' : `● ${s.label}`}
                </div>
                {p.stock > 0 && (
                  <button onClick={() => setToast(`${p.name} buyurtmaga qo'shildi`)}
                    className="mt-1.5 w-full text-[11px] py-1.5 rounded-lg bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-gray-600 dark:text-dark-300 hover:bg-gray-900 dark:hover:bg-white hover:text-white dark:hover:text-gray-900 hover:border-gray-900 dark:hover:border-white transition-all flex items-center justify-center gap-1">
                    <IconPlus size={11} /> Qo'shish
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ===== DEBT =====
export function AgentDebt() {
  const [toast, setToast] = useState(null)
  const total = debtors.reduce((a, b) => a + b.amount, 0)

  return (
    <div className="page-enter">
      <PageHeader title="Qarzdorlar" subtitle={`Jami ${formatMoney(total)} so'm`}
        actions={<Btn variant="secondary" onClick={() => setToast('SMS yuborildi')}><IconSend size={13} /> SMS</Btn>} />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        <StatCard icon={IconReceipt} label="Jami qarz" value={formatMoney(total)} diffType="down" />
        <StatCard icon={IconBuildingStore} label="Do'konlar" value={`${debtors.length} ta`} />
      </div>
      <div className="space-y-3">
        {debtors.map(d => (
          <div key={d.id} className="card p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="font-medium text-sm text-gray-800 dark:text-dark-100">{d.storeName}</div>
              <span className="font-mono text-sm font-medium text-red-500 dark:text-red-400">{formatMoney(d.amount)}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-[10px] text-gray-400 flex items-center gap-1"><IconCalendar size={10} />Oxirgi: {d.lastPayment}</div>
              <Badge variant={d.daysOverdue > 30 ? 'red' : d.daysOverdue > 0 ? 'amber' : 'green'}>
                {d.daysOverdue > 0 ? `${d.daysOverdue} kun o'tgan` : `${Math.abs(d.daysOverdue)} kun qoldi`}
              </Badge>
            </div>
            <ProgressBar value={d.progress} color={d.daysOverdue > 30 ? 'red' : d.daysOverdue > 0 ? 'amber' : 'green'} className="mb-3" />
            <div className="flex gap-2">
              <button onClick={() => setToast('SMS yuborildi')} className="flex-1 text-[11px] py-1.5 rounded-lg btn-secondary flex items-center justify-center gap-1"><IconMessage size={12} /> SMS</button>
              <button className="flex-1 text-[11px] py-1.5 rounded-lg btn-secondary flex items-center justify-center gap-1"><IconSearch size={12} /> Batafsil</button>
              <button onClick={() => setToast(`${d.storeName} to'ladi deb belgilandi`)} className="flex-1 text-[11px] py-1.5 rounded-lg btn-primary flex items-center justify-center gap-1"><IconCheck size={12} /> To'landi</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ===== REPORT =====
export function AgentReport() {
  const { dark } = useTheme()
  const textColor = dark ? '#555' : '#9ca3af'
  const axisColor = dark ? '#2a2a2a' : '#e5e7eb'
  const data = salesData.agentWeekly.map((v, i) => ({ name: salesData.weekLabels[i], sotuv: v }))

  return (
    <div className="page-enter">
      <PageHeader title="Hisobot" subtitle="4-iyun 2026"
        actions={<><Btn variant="secondary"><IconDownload size={13} /> Export</Btn></>} />
      <div className="grid grid-cols-2 gap-2.5 mb-4">
        <StatCard icon={IconShoppingCart} label="Bugungi sotuv" value="12" diff="↑ +3" diffType="up" />
        <StatCard icon={IconCoin} label="Summa" value="4.2M" diff="↑ +12%" diffType="up" />
        <StatCard icon={IconBuildingStore} label="Do'konlar" value="7/14" diff="50%" diffType="up" />
        <StatCard icon={IconStar} label="KPI" value="A+" diff="312 ta sotuv" diffType="up" />
      </div>
      <div className="card p-4 mb-4">
        <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-3">Haftalik sotuv</div>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={data} barSize={18}>
            <CartesianGrid vertical={false} stroke={axisColor} strokeWidth={0.5} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: textColor, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: dark ? '#141414' : '#fff', border: `1px solid ${dark ? '#2a2a2a' : '#e5e7eb'}`, borderRadius: 8, fontSize: 11 }} />
            <Bar dataKey="sotuv" fill={dark ? '#e0e0e0' : '#111827'} radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="card p-4">
        <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-3">Sotuv logi</div>
        <div className="space-y-2">
          {salesLog.map((l, i) => (
            <div key={i} className="flex items-center gap-2.5 p-2.5 bg-gray-50 dark:bg-dark-800 rounded-lg">
              <span className="text-[10px] font-mono text-gray-400 flex-shrink-0 w-9">{l.time}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
              <div className="flex-1 text-xs text-gray-700 dark:text-dark-200 truncate">{l.store} — {l.item}</div>
              <span className="text-xs font-mono font-medium text-gray-800 dark:text-dark-100">{formatMoney(l.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ===== NEW STORE =====
export function NewStore() {
  const navigate = useNavigate()
  const [toast, setToast] = useState(null)
  const [days, setDays] = useState({ Du: true, Se: true, Ch: true, Pa: true, Ju: true, Sh: false, Ya: false })
  const [tags, setTags] = useState(['Supermarket'])
  const [toggles, setToggles] = useState({ active: true, route: true, sms: false })
  const [gpsText, setGpsText] = useState('')
  const allTags = ['Supermarket', 'Mini market", "Do'kon", "Bozor', 'Restoran', 'Kafe', 'Ombor']

  const toggleTag = (t) => setTags(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])

  const getGPS = () => {
    setGpsText('Aniqlanmoqda...')
    setTimeout(() => setGpsText('41.2995° N, 69.2401° E'), 1000)
  }

  const save = () => {
    setToast("Do'kon muvaffaqiyatli qo'shildi!")
    setTimeout(() => navigate('/agent'), 1500)
  }

  return (
    <div className="page-enter">
      <PageHeader title="Yangi do"kon qo'shish" subtitle="Barcha maydonlarni to"ldiring"
        actions={<>
          <Btn variant="secondary" onClick={() => navigate(-1)}><IconX size={13} /> Bekor</Btn>
          <Btn variant="primary" onClick={save}><IconCheck size={13} /> Saqlash</Btn>
        </>} />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          {/* Asosiy */}
          <div className="card p-5">
            <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4 flex items-center gap-2"><IconInfoCircle size={13} />Asosiy ma'lumotlar</div>
            <div className="border-2 border-dashed border-gray-200 dark:border-dark-700 rounded-xl h-24 flex flex-col items-center justify-center gap-1.5 cursor-pointer hover:border-gray-300 dark:hover:border-dark-600 transition-colors mb-4">
              <IconCamera size={20} className="text-gray-300 dark:text-dark-600" />
              <span className="text-xs text-gray-400 dark:text-dark-500">Do'kon rasmi yuklash</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <Input label="Savdo nuqtasi nomi" required placeholder="Baraka Supermarket" />
              <Input label="Yuridik nomi" placeholder="Baraka Trade LLC" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <Input label="Manzil" placeholder="Ko'cha, uy raqami" />
              <Input label="Mo'ljal" placeholder="Yaqin orientir" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-medium text-gray-500 dark:text-dark-400">GPS joylashuv</label>
              <div className="flex gap-2">
                <input readOnly value={gpsText} placeholder="Koordinatalar..." className="input-field flex-1" />
                <button onClick={getGPS} className="flex items-center gap-1.5 px-3 py-2 text-xs rounded-lg btn-secondary flex-shrink-0">
                  <IconMapPin size={13} className="text-green-500" /> Aniqlash
                </button>
              </div>
            </div>
          </div>

          {/* Aloqa */}
          <div className="card p-5">
            <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4 flex items-center gap-2"><IconPhone size={13} />Aloqa</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input label="Bog'lanish uchun shaxs" placeholder="To'liq ism" />
              <Input label="Telefon" required placeholder="+998 90 123 45 67" />
            </div>
          </div>

          {/* Tashrif kunlari */}
          <div className="card p-5">
            <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4 flex items-center gap-2"><IconCalendar size={13} />Tashrif kunlari</div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(days).map(d => (
                <button key={d} onClick={() => setDays(p => ({ ...p, [d]: !p[d] }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                    ${days[d] ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'bg-gray-50 dark:bg-dark-800 text-gray-500 dark:text-dark-400 border-gray-200 dark:border-dark-700'}`}>
                  {d === 'Du' ? 'Dushanba' : d === 'Se' ? 'Seshanba' : d === 'Ch' ? 'Chorshanba' : d === 'Pa' ? 'Payshanba' : d === 'Ju' ? 'Juma' : d === 'Sh' ? 'Shanba' : 'Yakshanba'}
                </button>
              ))}
            </div>
          </div>

          {/* Toifalar */}
          <div className="card p-5">
            <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4 flex items-center gap-2"><IconTag size={13} />Toifalar</div>
            <div className="flex flex-wrap gap-2">
              {allTags.map(t => (
                <button key={t} onClick={() => toggleTag(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all
                    ${tags.includes(t) ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white' : 'bg-gray-50 dark:bg-dark-800 text-gray-500 dark:text-dark-400 border-gray-200 dark:border-dark-700'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Side */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4 flex items-center gap-2"><IconMapPin size={13} />Hudud va toifa</div>
            <div className="space-y-3">
              <Select label="Hudud" required options={['Yunusobod', 'Chilonzor', 'Mirzo Ulugbek', 'Sergeli', 'Shayxontohur', 'Uchtepa', 'Yakkasaroy']} value="" onChange={() => {}} />
              <Select label="Client toifasi" options={['A — Premium', 'B — O\'rta', 'C — Kichik']} value="" onChange={() => {}} />
            </div>
          </div>

          <div className="card p-5">
            <div className="text-xs font-semibold text-gray-500 dark:text-dark-400 uppercase tracking-wider mb-4 flex items-center gap-2"><IconSettings size={13} />Sozlamalar</div>
            <div className="space-y-1">
              {[
                { key: 'active', label: 'Faol holat' },
                { key: 'route', label: 'Marshrut qo\'shish' },
                { key: 'sms', label: 'SMS eslatma' },
              ].map(({ key, label }) => (
                <div key={key} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-dark-800 last:border-0">
                  <span className="text-sm text-gray-700 dark:text-dark-200">{label}</span>
                  <Toggle checked={toggles[key]} onChange={v => setToggles(t => ({ ...t, [key]: v }))} />
                </div>
              ))}
            </div>
          </div>

          <Btn variant="primary" className="w-full justify-center py-2.5 text-sm" onClick={save}>
            <IconCheck size={14} /> Do'konni saqlash
          </Btn>
          <Btn variant="secondary" className="w-full justify-center" onClick={() => navigate(-1)}>
            <IconX size={14} /> Bekor qilish
          </Btn>
        </div>
      </div>
    </div>
  )
}
