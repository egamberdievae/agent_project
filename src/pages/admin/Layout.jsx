import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context'
import { Logo, ThemeToggle, Avatar } from '../../components/UI'
import {
  IconLayoutDashboard, IconPackage, IconBuildingStore,
  IconReceipt, IconChartBar, IconUsers, IconSettings,
  IconWorld, IconBell, IconSearch, IconLogout, IconChevronRight, IconPlus
} from '@tabler/icons-react'

const navItems = [
  { group: 'Asosiy', items: [
    { path: '/admin', label: 'Dashboard', icon: IconLayoutDashboard },
    { path: '/admin/katalog', label: 'Katalog', icon: IconPackage },
    { path: '/admin/dokonlar', label: "Do'konlar", icon: IconBuildingStore },
  ]},
  { group: 'Moliya', items: [
    { path: '/admin/qarzdorlar', label: 'Qarzdorlar', icon: IconReceipt, badge: 12 },
    { path: '/admin/hisobot', label: 'Hisobot', icon: IconChartBar },
  ]},
  { group: 'Boshqaruv', items: [
    { path: '/admin/agentlar', label: 'Agentlar', icon: IconUsers },
    { path: '/admin/sozlamalar', label: 'Sozlamalar', icon: IconSettings },
    { path: '/admin/landing', label: 'Landing page', icon: IconWorld },
  ]},
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const currentTitle = navItems.flatMap(g => g.items).find(i => i.path === location.pathname)?.label || 'Dashboard'

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-dark-950">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-[220px]' : 'w-[56px]'} flex-shrink-0 bg-white dark:bg-dark-900 border-r border-gray-200 dark:border-dark-700 flex flex-col transition-all duration-200 overflow-hidden`}>
        <div className="px-4 py-4 border-b border-gray-100 dark:border-dark-700 flex items-center justify-between">
          {sidebarOpen ? <Logo /> : (
            <div className="w-7 h-7 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center">
              <IconChartBar size={14} className="text-white dark:text-gray-900" />
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto py-2 px-2">
          {navItems.map(group => (
            <div key={group.group} className="mb-3">
              {sidebarOpen && (
                <div className="text-[9px] font-semibold text-gray-400 dark:text-dark-500 uppercase tracking-widest px-3 mb-1">{group.group}</div>
              )}
              {group.items.map(({ path, label, icon: Icon, badge }) => (
                <div
                  key={path}
                  onClick={() => navigate(path)}
                  className={`sidebar-item mb-0.5 ${location.pathname === path ? 'active' : ''}`}
                  title={!sidebarOpen ? label : ''}
                >
                  <Icon size={16} className="flex-shrink-0" />
                  {sidebarOpen && <span className="flex-1 text-[13px]">{label}</span>}
                  {sidebarOpen && badge && (
                    <span className="text-[9px] font-mono bg-red-500 text-white px-1.5 py-0.5 rounded-full">{badge}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 dark:border-dark-700 p-2">
          {user && sidebarOpen && (
            <div className="flex items-center gap-2 px-2 py-2 mb-1">
              <Avatar initials={user.avatar} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-gray-800 dark:text-dark-100 truncate">{user.name}</div>
                <div className="text-[10px] text-gray-400 dark:text-dark-500">Super admin</div>
              </div>
            </div>
          )}
          <div onClick={() => { logout(); navigate('/login') }}
            className="sidebar-item text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-300">
            <IconLogout size={16} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-[13px]">Chiqish</span>}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-12 bg-white dark:bg-dark-900 border-b border-gray-200 dark:border-dark-700 flex items-center px-4 gap-3 flex-shrink-0">
          <button onClick={() => setSidebarOpen(v => !v)} className="text-gray-400 dark:text-dark-500 hover:text-gray-600 dark:hover:text-dark-300 transition-colors">
            <IconChevronRight size={16} className={`transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
          </button>
          <span className="text-sm font-medium text-gray-800 dark:text-dark-100">{currentTitle}</span>
          <span className="text-xs text-gray-400 dark:text-dark-500">4-iyun 2026</span>
          <div className="flex-1" />
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 rounded-lg cursor-text">
            <IconSearch size={13} className="text-gray-400" />
            <span className="text-xs text-gray-400 dark:text-dark-500 font-mono hidden sm:block">Qidirish... ⌘K</span>
          </div>
          <button className="relative w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700 text-gray-500 dark:text-dark-400 hover:text-gray-700 dark:hover:text-dark-200 transition-colors">
            <IconBell size={15} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white dark:border-dark-900" />
          </button>
          <ThemeToggle />
          <button onClick={() => navigate('/admin/dokonlar')} className="btn-primary flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg hidden sm:flex">
            <IconPlus size={13} /> Yangi
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-5">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
