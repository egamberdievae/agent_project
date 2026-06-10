import { todayRoute } from '../../data/mock'
import Badge from '../../components/ui/Badge'
import { MapPin, Clock, Navigation, ChevronRight } from 'lucide-react'

const statusCls = {
  done: 'bg-emerald-950/50 text-emerald-400 border-emerald-900/50',
  current: 'bg-blue-950/50 text-blue-400 border-blue-900/50',
  pending: 'bg-[rgb(var(--bg4))] text-[rgb(var(--text3))] border-[rgb(var(--border))]',
  urgent: 'bg-red-950/50 text-red-400 border-red-900/50',
}

export default function AgentMap() {
  const current = todayRoute.find(r => r.status === 'current')
  return (
    <div className="flex flex-col lg:flex-row h-full animate-fade-up" style={{minHeight:'calc(100vh - 120px)'}}>
      {/* Map */}
      <div className="flex-1 relative min-h-[300px] lg:min-h-0">
        <iframe
          src="https://yandex.uz/map-widget/v1/?ll=69.279737%2C41.299496&z=12&l=map&pt=69.279737,41.299496,pm2rdl~69.220737,41.320496,pm2gnl~69.310737,41.280496,pm2gnl~69.250737,41.310496,pm2gnl~69.295737,41.260496,pm2gnl"
          className="w-full h-full border-none" style={{minHeight:300}}
          allowFullScreen title="Marshrut xaritasi"/>
        {/* Search overlay */}
        <div className="absolute top-3 left-3 right-3">
          <div className="flex items-center gap-2 bg-[rgb(var(--bg2))]/95 backdrop-blur border border-[rgb(var(--border))] rounded-xl px-3 py-2 shadow-lg">
            <MapPin size={13} className="text-[rgb(var(--text3))] flex-shrink-0"/>
            <span className="text-xs text-[rgb(var(--text3))]">Do'kon qidirish...</span>
          </div>
        </div>
      </div>

      {/* Side panel */}
      <div className="w-full lg:w-80 bg-[rgb(var(--bg2))] border-t lg:border-t-0 lg:border-l border-[rgb(var(--border))] flex flex-col">
        {/* Next stop */}
        {current && (
          <div className="p-4 border-b border-[rgb(var(--border))]">
            <div className="text-[10px] text-[rgb(var(--text3))] uppercase tracking-wider mb-2">Keyingi nuqta</div>
            <div className="text-sm font-medium text-[rgb(var(--text))] mb-1">{current.name}</div>
            <div className="flex items-center gap-1 text-[10px] text-[rgb(var(--text3))] mb-3">
              <MapPin size={10}/>{current.address}
            </div>
            <div className="flex gap-2 mb-3">
              <div className="flex items-center gap-1 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg px-2.5 py-1.5 text-xs text-[rgb(var(--text2))]">
                <MapPin size={12}/>{current.dist} km
              </div>
              <div className="flex items-center gap-1 bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-lg px-2.5 py-1.5 text-xs text-[rgb(var(--text2))]">
                <Clock size={12}/>~{Math.round(current.dist * 3.5)} min
              </div>
            </div>
            <button className="w-full bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-xl py-2.5 text-sm font-medium hover:opacity-85 transition-all flex items-center justify-center gap-2">
              <Navigation size={14}/>Navigatsiya boshlash
            </button>
          </div>
        )}

        {/* Stops list */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="text-[10px] text-[rgb(var(--text3))] uppercase tracking-wider mb-2 px-1">Barcha to'xtashlar</div>
          <div className="space-y-1">
            {todayRoute.map((r,i) => (
              <div key={r.id}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all hover:bg-[rgb(var(--bg3))] ${r.status==='current'?'bg-blue-950/20 border border-blue-900/30':''}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono border flex-shrink-0 ${statusCls[r.status]}`}>
                  {r.status==='done'?'✓':i+1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-medium truncate ${r.status==='current'?'text-blue-400':'text-[rgb(var(--text))]'}`}>{r.name}</div>
                  <div className="text-[10px] text-[rgb(var(--text3))] mt-0.5">{r.address}</div>
                </div>
                <span className="text-[10px] text-[rgb(var(--text3))] font-mono flex-shrink-0">{r.dist}km</span>
                <ChevronRight size={12} className="text-[rgb(var(--text3))] flex-shrink-0"/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
