import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { TrendingUp, User, Lock, Eye, EyeOff, Shield } from 'lucide-react'

const ACCOUNTS = {
  admin:  { pass:'admin123', role:'admin', name:'Aziz Karimov', initials:'AK' },
  agent1: { pass:'agent123', role:'agent', name:'Jasur Toshmatov', initials:'JT' },
  agent2: { pass:'agent456', role:'agent', name:'Malika Karimova', initials:'MK' },
}

export default function LoginPage() {
  const navigate = useNavigate()
  const setUser = useAppStore(s => s.setUser)
  const theme = useAppStore(s => s.theme)
  const toggleTheme = useAppStore(s => s.toggleTheme)

  const [login, setLogin] = useState('')
  const [pass, setPass] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const doLogin = () => {
    setError('')
    if (!login) { setError('Login kiriting'); return }
    if (!pass) { setError('Parol kiriting'); return }
    setLoading(true)
    setTimeout(() => {
      const acc = ACCOUNTS[login]
      if (!acc) { setError('Login topilmadi'); setLoading(false); return }
      if (acc.pass !== pass) { setError("Parol noto'g'ri"); setLoading(false); return }
      setUser({ login, role: acc.role, name: acc.name, initials: acc.initials })
      navigate(acc.role === 'admin' ? '/admin' : '/agent')
    }, 800)
  }

  const fillDemo = (l, p) => { setLogin(l); setPass(p); setError('') }

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] flex items-center justify-center p-5 relative">
      {/* Grid bg */}
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage:'linear-gradient(rgb(var(--border)) 1px,transparent 1px),linear-gradient(90deg,rgb(var(--border)) 1px,transparent 1px)', backgroundSize:'48px 48px' }} />

      {/* Theme toggle */}
      <button onClick={toggleTheme} className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-xl bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] transition-colors text-sm">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>

      <div className="w-full max-w-sm animate-fade-up">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2.5 mb-10">
          <div className="w-9 h-9 bg-[rgb(var(--text))] rounded-xl flex items-center justify-center">
            <TrendingUp size={20} className="text-[rgb(var(--bg))]" />
          </div>
          <span className="text-xl font-medium text-[rgb(var(--text))] tracking-tight">
            Sale<span className="text-[rgb(var(--text3))]">Track</span>
          </span>
        </div>

        {/* Card */}
        <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-2xl p-7">
          <h1 className="text-lg font-medium text-[rgb(var(--text))] mb-1">Xush kelibsiz</h1>
          <p className="text-sm text-[rgb(var(--text3))] mb-6">Hisobingizga kiring</p>

          {/* Login input */}
          <div className="mb-4">
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Login</label>
            <div className="relative">
              <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text3))]" />
              <input value={login} onChange={e => { setLogin(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && doLogin()}
                placeholder="login kiriting"
                className="input w-full pl-9 text-sm" />
            </div>
          </div>

          {/* Password input */}
          <div className="mb-5">
            <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Parol</label>
            <div className="relative">
              <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text3))]" />
              <input value={pass} onChange={e => { setPass(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && doLogin()}
                type={showPass ? 'text' : 'password'}
                placeholder="parol kiriting"
                className="input w-full pl-9 pr-9 text-sm" />
              <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[rgb(var(--text3))] hover:text-[rgb(var(--text2))]">
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs text-red-400 mb-4 p-2.5 bg-red-950/30 rounded-lg border border-red-900/50">
              <span>⚠</span>{error}
            </div>
          )}

          <button onClick={doLogin} disabled={loading}
            className="w-full bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-xl py-3 text-sm font-medium hover:opacity-85 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? <span className="w-4 h-4 border-2 border-[rgb(var(--bg))]/30 border-t-[rgb(var(--bg))] rounded-full animate-spin" /> : null}
            {loading ? 'Kirish...' : 'Kirish'}
          </button>

          {/* Demo accounts */}
          <div className="mt-5 p-3 bg-[rgb(var(--bg3))] rounded-xl border border-[rgb(var(--border))]">
            <div className="text-[10px] font-medium text-[rgb(var(--text3))] uppercase tracking-wider mb-2.5">Demo hisoblar</div>
            <div className="flex flex-col gap-1.5">
              {[
                { l:'admin', p:'admin123', name:'Admin panel', icon:<Shield size={12}/> },
                { l:'agent1', p:'agent123', name:'Agent (Jasur)', icon:<span className="text-xs">👤</span> },
                { l:'agent2', p:'agent456', name:'Agent (Malika)', icon:<span className="text-xs">👤</span> },
              ].map(d => (
                <button key={d.l} onClick={() => fillDemo(d.l, d.p)}
                  className="flex items-center justify-between text-xs text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] py-1.5 px-2 rounded-lg hover:bg-[rgb(var(--bg4))] transition-colors text-left">
                  <div className="flex items-center gap-2">{d.icon}<span>{d.l} / {d.p}</span></div>
                  <span className="text-[rgb(var(--text3))]">{d.name} →</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
