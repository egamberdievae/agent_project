import { salesData, weeklyData, agents } from "../../data/mock"
import { stores } from "../../data/mock"
import { StatCard } from "../../components/ui/Card"
import Button from "../../components/ui/Button"
import Badge from "../../components/ui/Badge"
import { useAppStore } from "../../store/useAppStore"
import { exportAgentsToExcel, exportStoresToExcel } from "../../lib/excel"
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Legend
} from "recharts"
import { FileSpreadsheet, FileText, TrendingUp, DollarSign, Star, Store } from "lucide-react"

export default function AdminReport() {
  const addToast = useAppStore(s => s.addToast)

  const handleExcelExport = () => {
    try {
      exportAgentsToExcel(agents)
      addToast("Excel fayl yuklab olindi!","success")
    } catch {
      addToast("Eksport xatosi","error")
    }
  }

  return (
    <div className="p-5 animate-fade-up space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Hisobot va analitika</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">Iyun 2026</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleExcelExport}><FileSpreadsheet size={13}/>Excel</Button>
          <Button variant="primary" onClick={() => addToast("PDF tayyorlanmoqda...","info")}><FileText size={13}/>PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={<TrendingUp size={15} className="text-[rgb(var(--text2))]"/>} label="Oylik sotuv" value="2,847" diff="+23%" diffType="up"/>
        <StatCard icon={<DollarSign size={15} className="text-[rgb(var(--text2))]"/>} label="Daromad" value="148M" diff="+18%" diffType="up"/>
        <StatCard icon={<Star size={15} className="text-[rgb(var(--text2))]"/>} label="Eng yaxshi" value="B. Usmonov" diff="312 ta sotuv" diffType="up"/>
        <StatCard icon={<Store size={15} className="text-[rgb(var(--text2))]"/>} label="Top dokon" value="Baraka SM" diff="12.4M" diffType="up"/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
          <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-4">Oylik sotuv va maqsad</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={salesData} barSize={18}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))"/>
              <XAxis dataKey="month" tick={{fontSize:10,fill:"rgb(var(--text3))"}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:10,fill:"rgb(var(--text3))"}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:"rgb(var(--bg2))",border:"1px solid rgb(var(--border))",borderRadius:8,fontSize:11}}/>
              <Legend wrapperStyle={{fontSize:10,color:"rgb(var(--text3))"}}/>
              <Bar dataKey="sales" name="Sotuv" fill="rgb(var(--text))" opacity={0.85} radius={[3,3,0,0]}/>
              <Bar dataKey="target" name="Maqsad" fill="rgb(var(--bg4))" radius={[3,3,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Agent KPI — iyun</div>
            <Button size="sm" onClick={handleExcelExport}><FileSpreadsheet size={11}/>Export</Button>
          </div>
          <div className="space-y-1">
            {[...agents].sort((a,b) => b.monthlySales-a.monthlySales).map((a,i) => (
              <div key={a.id} className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-[rgb(var(--bg3))] transition-colors">
                <span className="text-[10px] font-mono text-[rgb(var(--text3))] w-5">{String(i+1).padStart(2,"0")}</span>
                <div className="w-6 h-6 rounded-full bg-[rgb(var(--bg4))] flex items-center justify-center text-[9px] font-medium text-[rgb(var(--text2))]">{a.initials}</div>
                <div className="flex-1">
                  <div className="text-xs font-medium text-[rgb(var(--text))]">{a.name}</div>
                  <div className="text-[10px] text-[rgb(var(--text3))]">{a.zone}</div>
                </div>
                <div className="text-xs font-mono font-medium text-[rgb(var(--text))]">{a.monthlySales}</div>
                <Badge variant={a.kpi.includes("A")?"green":a.kpi.includes("B")?"amber":"gray"}>{a.kpi}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
        <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-4">Yillik tendensiya</div>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))"/>
            <XAxis dataKey="month" tick={{fontSize:10,fill:"rgb(var(--text3))"}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:10,fill:"rgb(var(--text3))"}} axisLine={false} tickLine={false}/>
            <Tooltip contentStyle={{background:"rgb(var(--bg2))",border:"1px solid rgb(var(--border))",borderRadius:8,fontSize:11}}/>
            <Line type="monotone" dataKey="sales" name="Sotuv" stroke="rgb(var(--text))" strokeWidth={1.5} dot={{fill:"rgb(var(--text))",r:3}}/>
            <Line type="monotone" dataKey="target" name="Maqsad" stroke="rgb(var(--border2))" strokeWidth={1} strokeDasharray="4 4" dot={false}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
