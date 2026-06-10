import { Outlet, NavLink, useNavigate } from "react-router-dom"
import { useAppStore } from "../../store/useAppStore"
import { useState, useEffect } from "react"
import {
  LayoutDashboard, Package, Store, Receipt, BarChart2,
  Users, Settings, TrendingUp, Bell, Sun, Moon, LogOut, Search
} from "lucide-react"
import GlobalSearch from "../../components/ui/GlobalSearch"

const navItems = [
  { to:"/admin", label:"Dashboard", icon:LayoutDashboard, end:true },
  { to:"/admin/catalog", label:"Katalog", icon:Package },
  { to:"/admin/stores", label:"Do'konlar", icon:Store },
  { to:"/admin/debt", label:"Qarzdorlar", icon:Receipt, badge:12 },
  { to:"/admin/report", label:"Hisobot", icon:BarChart2 },
  { to:"/admin/agents", label:"Agentlar", icon:Users },
  { to:"/admin/settings", label:"Sozlamalar", icon:Settings },
]

export default function AdminLayout() {
  const { user, logout, theme, toggleTheme, notifications, markAllRead } = useAppStore()
  const navigate = useNavigate()
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const unread = notifications.filter(n => !n.read).length

  useEffect(() => {
    const down = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true) }
    }
    window.addEventListener("keydown", down)
    return () => window.removeEventListener("keydown", down)
  }, [])

  // Close notif on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifOpen && !e.target.closest("[data-notif]")) setNotifOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [notifOpen])

  return (
    <div className="flex h-screen overflow-hidden bg-[rgb(var(--bg))]">
      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)}/>

      {/* Sidebar */}
      <aside className="w-56 bg-[rgb(var(--bg2))] border-r border-[rgb(var(--border))] flex flex-col flex-shrink-0">
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-[rgb(var(--border))]">
          <div className="w-7 h-7 bg-[rgb(var(--text))] rounded-lg flex items-center justify-center flex-shrink-0">
            <TrendingUp size={15} className="text-[rgb(var(--bg))]"/>
          </div>
          <span className="text-sm font-medium text-[rgb(var(--text))] tracking-tight">
            Sale<span className="text-[rgb(var(--text3))]">Track</span>
          </span>
        </div>

        <div className="px-3 py-2 border-b border-[rgb(var(--border))] flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[rgb(var(--bg4))] border border-[rgb(var(--border))] flex items-center justify-center text-xs font-medium text-[rgb(var(--text2))]">
            {user?.initials}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-medium text-[rgb(var(--text))] truncate">{user?.name}</div>
            <div className="text-[10px] text-[rgb(var(--text3))]">Super admin</div>
          </div>
        </div>

        <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
          {navItems.map(({ to, label, icon:Icon, end, badge }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all duration-150 ${
                  isActive ? "bg-[rgb(var(--bg4))] text-[rgb(var(--text))]"
                  : "text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg3))] hover:text-[rgb(var(--text))]"
                }`}>
              <Icon size={15} className="flex-shrink-0"/>
              <span className="flex-1">{label}</span>
              {badge && <span className="text-[9px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-mono">{badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="px-2 py-2 border-t border-[rgb(var(--border))]">
          <button onClick={() => { logout(); navigate("/login") }}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-xs text-[rgb(var(--text3))] hover:bg-[rgb(var(--bg3))] hover:text-red-400 transition-all">
            <LogOut size={15}/><span>Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-12 bg-[rgb(var(--bg2))] border-b border-[rgb(var(--border))] flex items-center px-5 gap-3 flex-shrink-0">
          {/* Search bar */}
          <button onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg px-3 py-1.5 text-xs text-[rgb(var(--text3))] hover:border-[rgb(var(--border2))] transition-colors w-56 cursor-pointer">
            <Search size={12}/>
            <span className="flex-1 text-left">Qidirish...</span>
            <kbd className="text-[9px] px-1 py-0.5 bg-[rgb(var(--bg4))] rounded font-mono border border-[rgb(var(--border2))]">⌘K</kbd>
          </button>
          <div className="flex-1"/>
          <div className="flex items-center gap-1.5">
            <button onClick={toggleTheme}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] transition-colors">
              {theme==="dark" ? <Sun size={14}/> : <Moon size={14}/>}
            </button>
            <div className="relative" data-notif>
              <button onClick={() => { setNotifOpen(!notifOpen); if(!notifOpen) markAllRead() }}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] transition-colors relative">
                <Bell size={14}/>
                {unread > 0 && <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full border border-[rgb(var(--bg2))]"/>}
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-10 w-72 bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl shadow-2xl z-50 overflow-hidden animate-fade-in">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[rgb(var(--border))]">
                    <span className="text-sm font-medium text-[rgb(var(--text))]">Bildirishnomalar</span>
                    <button onClick={markAllRead} className="text-xs text-[rgb(var(--text3))] hover:text-[rgb(var(--text2))] transition-colors">Barchasini o'qi</button>
                  </div>
                  {notifications.map(n => (
                    <div key={n.id} className={`flex items-start gap-3 px-4 py-3 border-b border-[rgb(var(--border))] last:border-0 transition-colors ${!n.read ? "bg-[rgb(var(--bg3))]" : ""}`}>
                      {!n.read && <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0"/>}
                      <div className={!n.read ? "" : "ml-3"}>
                        <div className="text-xs text-[rgb(var(--text))]">{n.text}</div>
                        <div className="text-[10px] text-[rgb(var(--text3))] mt-0.5">{n.time} oldin</div>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="py-8 text-center text-xs text-[rgb(var(--text3))]">Bildirishnoma yo'q</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto"><Outlet/></main>
      </div>
    </div>
  )
}
