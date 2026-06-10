import { Outlet, NavLink, useNavigate } from "react-router-dom"
import { useAppStore } from "../../store/useAppStore"
import {
  Home, Map, Package, Receipt, BarChart2,
  Plus, TrendingUp, Bell, Sun, Moon, LogOut
} from "lucide-react"

const navItems = [
  { to: "/agent", label: "Bosh", icon: Home, end: true },
  { to: "/agent/map", label: "Xarita", icon: Map },
  { to: "/agent/catalog", label: "Katalog", icon: Package },
  { to: "/agent/debt", label: "Qarzlar", icon: Receipt, badge: 3 },
  { to: "/agent/report", label: "Hisobot", icon: BarChart2 },
]

export default function AgentLayout() {
  const { user, logout, theme, toggleTheme, notifications } = useAppStore()
  const navigate = useNavigate()
  const unread = notifications.filter(n => !n.read).length

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-hidden bg-[rgb(var(--bg))]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-52 bg-[rgb(var(--bg2))] border-r border-[rgb(var(--border))] flex-col flex-shrink-0">
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-[rgb(var(--border))]">
          <div className="w-7 h-7 bg-[rgb(var(--text))] rounded-lg flex items-center justify-center">
            <TrendingUp size={15} className="text-[rgb(var(--bg))]" />
          </div>
          <span className="text-sm font-medium text-[rgb(var(--text))] tracking-tight">
            Sale<span className="text-[rgb(var(--text3))]">Track</span>
          </span>
        </div>

        {/* Agent info */}
        <div className="px-3 py-2.5 border-b border-[rgb(var(--border))] flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[rgb(var(--bg4))] border border-[rgb(var(--border))] flex items-center justify-center text-xs font-medium text-[rgb(var(--text2))] flex-shrink-0">
            {user?.initials}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-[rgb(var(--text))] truncate">{user?.name}</div>
            <div className="text-[10px] text-[rgb(var(--text3))] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />Faol
            </div>
          </div>
        </div>

        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          {navItems.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                  isActive ? "bg-[rgb(var(--bg4))] text-[rgb(var(--text))]"
                  : "text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))]"
                }`
              }>
              <Icon size={15} className="flex-shrink-0" />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className="text-[9px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-mono">{badge}</span>
              )}
            </NavLink>
          ))}
          <NavLink to="/agent/new-store"
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                isActive ? "bg-[rgb(var(--bg4))] text-[rgb(var(--text))]"
                : "text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))]"
              }`
            }>
            <Plus size={15} /><span>Do'kon qo'shish</span>
          </NavLink>
        </nav>

        <div className="px-2 py-2 border-t border-[rgb(var(--border))] flex items-center gap-1">
          <button onClick={toggleTheme}
            className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[rgb(var(--text3))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))] transition-all">
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            <span>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button onClick={() => { logout(); navigate("/login") }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[rgb(var(--text3))] hover:bg-[rgb(var(--bg3))] hover:text-red-400 transition-all">
            <LogOut size={14} />
          </button>
        </div>
      </aside>

      {/* Mobile topbar */}
      <header className="lg:hidden h-12 bg-[rgb(var(--bg2))] border-b border-[rgb(var(--border))] flex items-center px-4 gap-3 flex-shrink-0">
        <div className="w-6 h-6 bg-[rgb(var(--text))] rounded-md flex items-center justify-center">
          <TrendingUp size={13} className="text-[rgb(var(--bg))]" />
        </div>
        <span className="text-sm font-medium text-[rgb(var(--text))]">
          Sale<span className="text-[rgb(var(--text3))]">Track</span>
        </span>
        <div className="flex-1" />
        <button onClick={toggleTheme}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] transition-colors">
          {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
        </button>
        <div className="relative">
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] text-[rgb(var(--text2))]">
            <Bell size={13} />
          </button>
          {unread > 0 && <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full" />}
        </div>
        <div className="w-7 h-7 rounded-full bg-[rgb(var(--bg4))] border border-[rgb(var(--border))] flex items-center justify-center text-[10px] font-medium text-[rgb(var(--text2))]">
          {user?.initials}
        </div>
      </header>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden bg-[rgb(var(--bg2))] border-t border-[rgb(var(--border))] flex flex-shrink-0 safe-area-pb">
          {navItems.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center gap-0.5 py-2.5 text-[9px] font-medium transition-colors relative ${
                  isActive ? "text-[rgb(var(--text))]" : "text-[rgb(var(--text3))]"
                }`
              }>
              <Icon size={20} />
              <span>{label}</span>
              {badge && (
                <span className="absolute top-1.5 right-1/4 text-[8px] bg-red-500 text-white w-3.5 h-3.5 flex items-center justify-center rounded-full font-mono">{badge}</span>
              )}
            </NavLink>
          ))}
          <NavLink to="/agent/new-store"
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center gap-0.5 py-2.5 text-[9px] font-medium transition-colors ${
                isActive ? "text-[rgb(var(--text))]" : "text-[rgb(var(--text3))]"
              }`
            }>
            <Plus size={20} /><span>Qo'shish</span>
          </NavLink>
        </nav>
      </div>
    </div>
  )
}
