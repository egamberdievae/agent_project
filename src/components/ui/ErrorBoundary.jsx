import { Component } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, RefreshCw } from 'lucide-react'

export class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { error: null } }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[rgb(var(--bg))] flex items-center justify-center p-6">
          <div className="text-center max-w-md">
            <div className="w-14 h-14 rounded-2xl bg-red-950/50 border border-red-900/50 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={24} className="text-red-400" />
            </div>
            <h1 className="text-lg font-medium text-[rgb(var(--text))] mb-2">Xatolik yuz berdi</h1>
            <p className="text-sm text-[rgb(var(--text3))] mb-6">{this.state.error.message}</p>
            <button onClick={() => window.location.reload()}
              className="flex items-center gap-2 mx-auto px-4 py-2 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-xl text-sm font-medium hover:opacity-85 transition-all">
              <RefreshCw size={14}/>Qayta yuklash
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] flex items-center justify-center p-6">
      <div className="text-center">
        <div className="text-8xl font-mono font-medium text-[rgb(var(--bg4))] mb-4">404</div>
        <h1 className="text-xl font-medium text-[rgb(var(--text))] mb-2">Sahifa topilmadi</h1>
        <p className="text-sm text-[rgb(var(--text3))] mb-8">Siz qidirgan sahifa mavjud emas yoki ko'chirilgan.</p>
        <div className="flex gap-3 justify-center">
          <Link to="/admin" className="px-4 py-2 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-xl text-sm font-medium hover:opacity-85 transition-all">
            Admin panelga
          </Link>
          <Link to="/agent" className="px-4 py-2 bg-[rgb(var(--bg3))] border border-[rgb(var(--border2))] text-[rgb(var(--text2))] rounded-xl text-sm hover:bg-[rgb(var(--bg4))] transition-all">
            Agent sahifasiga
          </Link>
        </div>
      </div>
    </div>
  )
}
