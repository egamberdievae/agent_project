import { useState } from "react"
import { useAppStore } from "../../store/useAppStore"
import Button from "../../components/ui/Button"
import Toggle from "../../components/ui/Toggle"
import Input, { Select } from "../../components/ui/Input"
import { Save, User, Bell, Lock, Palette } from "lucide-react"

export default function AdminSettings() {
  const { addToast, theme, toggleTheme } = useAppStore()
  const [settings, setSettings] = useState({ sms:true, telegram:true, email:false, push:true })
  const [profile, setProfile] = useState({ company:"Baraka Trade LLC", phone:"+998 71 123 45 67", address:"Toshkent, Yunusobod tumani", email:"info@barakatrade.uz" })
  const [pwd, setPwd] = useState({ old:"", new:"", confirm:"" })
  const [pwdErr, setPwdErr] = useState({})

  const toggle = (k) => setSettings(s => ({...s,[k]:!s[k]}))

  const savePwd = () => {
    const err = {}
    if (!pwd.old) err.old = "Joriy parolni kiriting"
    if (!pwd.new || pwd.new.length < 6) err.new = "Kamida 6 ta belgi"
    if (pwd.new !== pwd.confirm) err.confirm = "Parollar mos emas"
    setPwdErr(err)
    if (Object.keys(err).length === 0) { addToast("Parol o'zgartirildi!","success"); setPwd({ old:"",new:"",confirm:"" }) }
  }

  return (
    <div className="p-5 animate-fade-up">
      <div className="flex items-center justify-between mb-5">
        <div><h1 className="text-base font-medium text-[rgb(var(--text))]">Sozlamalar</h1></div>
        <Button variant="primary" onClick={() => addToast("Sozlamalar saqlandi","success")}><Save size={13}/>Saqlash</Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-4">
          {/* Company */}
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <User size={14} className="text-[rgb(var(--text3))]"/>
              <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Kompaniya</div>
            </div>
            <div className="space-y-3">
              <Input label="Kompaniya nomi" value={profile.company} onChange={e=>setProfile(p=>({...p,company:e.target.value}))}/>
              <Input label="Telefon" type="tel" value={profile.phone} onChange={e=>setProfile(p=>({...p,phone:e.target.value}))}/>
              <Input label="Email" type="email" value={profile.email} onChange={e=>setProfile(p=>({...p,email:e.target.value}))}/>
              <Input label="Manzil" value={profile.address} onChange={e=>setProfile(p=>({...p,address:e.target.value}))}/>
            </div>
          </div>

          {/* Password */}
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <Lock size={14} className="text-[rgb(var(--text3))]"/>
              <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Parolni o'zgartirish</div>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Joriy parol</label>
                <input type="password" value={pwd.old} onChange={e=>setPwd(p=>({...p,old:e.target.value}))}
                  className={`input w-full text-sm ${pwdErr.old?"border-red-500":""}`} placeholder="••••••••"/>
                {pwdErr.old && <p className="text-xs text-red-400 mt-1">{pwdErr.old}</p>}
              </div>
              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Yangi parol</label>
                <input type="password" value={pwd.new} onChange={e=>setPwd(p=>({...p,new:e.target.value}))}
                  className={`input w-full text-sm ${pwdErr.new?"border-red-500":""}`} placeholder="••••••••"/>
                {pwdErr.new && <p className="text-xs text-red-400 mt-1">{pwdErr.new}</p>}
              </div>
              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Yangi parolni tasdiqlang</label>
                <input type="password" value={pwd.confirm} onChange={e=>setPwd(p=>({...p,confirm:e.target.value}))}
                  className={`input w-full text-sm ${pwdErr.confirm?"border-red-500":""}`} placeholder="••••••••"/>
                {pwdErr.confirm && <p className="text-xs text-red-400 mt-1">{pwdErr.confirm}</p>}
              </div>
              <Button variant="primary" fullWidth onClick={savePwd}><Lock size={13}/>Parolni saqlash</Button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Notifications */}
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <Bell size={14} className="text-[rgb(var(--text3))]"/>
              <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Bildirishnomalar</div>
            </div>
            <Toggle checked={settings.sms} onChange={() => toggle("sms")} label="SMS eslatmalar (qarzdorlar)"/>
            <Toggle checked={settings.telegram} onChange={() => toggle("telegram")} label="Telegram bot (kunlik hisobot)"/>
            <Toggle checked={settings.email} onChange={() => toggle("email")} label="Email hisobot (haftalik PDF)"/>
            <Toggle checked={settings.push} onChange={() => toggle("push")} label="Push bildirishnomalar"/>
          </div>

          {/* Appearance */}
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <Palette size={14} className="text-[rgb(var(--text3))]"/>
              <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Ko'rinish</div>
            </div>
            <div className="flex gap-3">
              {["dark","light"].map(t => (
                <button key={t} onClick={() => theme !== t && toggleTheme()}
                  className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all ${
                    theme===t ? "bg-[rgb(var(--text))] text-[rgb(var(--bg))] border-[rgb(var(--text))]"
                    : "bg-[rgb(var(--bg3))] text-[rgb(var(--text2))] border-[rgb(var(--border))] hover:border-[rgb(var(--border2))]"
                  }`}>
                  {t==="dark" ? "🌙 Qorong'i" : "☀️ Yorug'"}
                </button>
              ))}
            </div>
          </div>

          {/* System */}
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-3">Tizim</div>
            <div className="space-y-3">
              <Select label="Til"><option>O'zbek</option><option>English</option></Select>
              <Select label="Valyuta"><option>So'm (UZS)</option><option>USD</option></Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
