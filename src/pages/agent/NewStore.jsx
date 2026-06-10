import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAppStore } from "../../store/useAppStore"
import Input, { Select, Textarea } from "../../components/ui/Input"
import Button from "../../components/ui/Button"
import Toggle from "../../components/ui/Toggle"
import { MapPin, Camera, ChevronRight, ChevronLeft, Check, AlertCircle } from "lucide-react"

const steps = ["Asosiy", "Aloqa", "Sozlama"]
const days = ["Du","Se","Ch","Pa","Ju","Sh","Ya"]
const tags = ["Supermarket","Mini market","Dokon","Bozor","Restoran","Kafe","Ombor"]
const regions = ["Yunusobod","Chilonzor","Mirzo Ulugbek","Sergeli","Shayxontohur","Uchtepa","Yakkasaroy"]
const clientTypes = ["A — Premium","B — Orta","C — Kichik"]

export default function AgentNewStore() {
  const nav = useNavigate()
  const addToast = useAppStore(s => s.addToast)
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name:"", legal:"", address:"", landmark:"", contact:"", phone:"",
    note:"", days:["Du","Se","Ch","Pa","Ju"], tags:["Supermarket"],
    region:"", clientType:"", active:true, inRoute:true, sms:false, gps:null,
  })

  const set = (k, v) => { setForm(f => ({...f,[k]:v})); setErrors(e => ({...e,[k]:null})) }
  const toggleArr = (arr, val) => arr.includes(val) ? arr.filter(x=>x!==val) : [...arr, val]

  // Validate current step
  const validateStep = (s) => {
    const err = {}
    if (s === 0) {
      if (!form.name.trim()) err.name = "Savdo nuqtasi nomi kiritilmagan"
      if (!form.address.trim()) err.address = "Manzil kiritilmagan"
    }
    if (s === 1) {
      if (!form.phone.trim()) err.phone = "Telefon raqami kiritilmagan"
      else if (form.phone.replace(/\D/g,"").length < 9) err.phone = "Telefon raqami noto'g'ri"
      if (form.days.length === 0) err.days = "Kamida bir kun tanlang"
    }
    if (s === 2) {
      if (!form.region) err.region = "Hudud tanlanmagan"
      if (form.tags.length === 0) err.tags = "Kamida bir toifa tanlang"
    }
    setErrors(err)
    return Object.keys(err).length === 0
  }

  const getGPS = () => {
    addToast("Joylashuv aniqlanmoqda...","info")
    setTimeout(() => { set("gps","41.2995, 69.2401"); addToast("Joylashuv aniqlandi!","success") }, 900)
  }

  const next = () => {
    if (!validateStep(step)) return
    if (step < 2) { setStep(s => s+1) } else { save() }
  }

  const save = () => {
    if (!validateStep(2)) return
    addToast(form.name + " muvaffaqiyatli qoshildi!","success")
    setTimeout(() => nav("/agent"), 1200)
  }

  return (
    <div className="animate-fade-up flex flex-col lg:flex-row min-h-full">
      <div className="flex-1 flex flex-col">
        {/* Step indicator */}
        <div className="bg-[rgb(var(--bg2))] border-b border-[rgb(var(--border))] px-4 py-3">
          <div className="flex items-center max-w-sm">
            {steps.map((s,i) => (
              <div key={s} className="flex items-center flex-1 last:flex-none">
                <button onClick={() => i < step && validateStep(i) && setStep(i)}
                  className={"flex items-center gap-1.5 text-xs font-medium transition-colors " +
                    (i===step?"text-[rgb(var(--text))]":i<step?"text-emerald-400":"text-[rgb(var(--text3))]")}>
                  <div className={"w-5 h-5 rounded-full flex items-center justify-center text-[9px] border transition-all " +
                    (i===step ? "bg-[rgb(var(--text))] text-[rgb(var(--bg))] border-[rgb(var(--text))]"
                    : i<step ? "bg-emerald-500 text-white border-emerald-500"
                    : "bg-[rgb(var(--bg3))] text-[rgb(var(--text3))] border-[rgb(var(--border))]")}>
                    {i<step ? <Check size={9}/> : i+1}
                  </div>
                  {s}
                </button>
                {i<steps.length-1 && (
                  <div className={"flex-1 h-px mx-2 transition-colors " + (i<step?"bg-emerald-500":"bg-[rgb(var(--border))]")}/>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 p-4 lg:p-5 overflow-y-auto">
          {/* Step 1 — Asosiy */}
          {step===0 && (
            <div className="space-y-4 animate-fade-up max-w-lg">
              <div className="border border-dashed border-[rgb(var(--border2))] rounded-xl h-24 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-[rgb(var(--text3))] transition-colors">
                <Camera size={22} className="text-[rgb(var(--text3))]"/>
                <span className="text-xs text-[rgb(var(--text3))]">Dokon rasmi yuklash (ixtiyoriy)</span>
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">
                  <span className="text-red-400 mr-1">*</span>Savdo nuqtasi nomi
                </label>
                <input value={form.name} onChange={e=>set("name",e.target.value)}
                  placeholder="Baraka Supermarket"
                  className={"input w-full text-sm " + (errors.name?"border-red-500":"")}/>
                {errors.name && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={11}/>{errors.name}</p>}
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Yuridik nomi</label>
                <input value={form.legal} onChange={e=>set("legal",e.target.value)}
                  placeholder="Baraka Trade LLC" className="input w-full text-sm"/>
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">
                  <span className="text-red-400 mr-1">*</span>Manzil
                </label>
                <input value={form.address} onChange={e=>set("address",e.target.value)}
                  placeholder="Kocha, uy raqami"
                  className={"input w-full text-sm " + (errors.address?"border-red-500":"")}/>
                {errors.address && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={11}/>{errors.address}</p>}
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Moljal</label>
                <input value={form.landmark} onChange={e=>set("landmark",e.target.value)}
                  placeholder="Yaqin orientir" className="input w-full text-sm"/>
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">GPS joylashuv</label>
                <div className="flex gap-2">
                  <input readOnly value={form.gps||""} placeholder="Koordinatalar..."
                    className="input flex-1 text-sm text-[rgb(var(--text3))]"/>
                  <button onClick={getGPS}
                    className={"flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs transition-all flex-shrink-0 " +
                      (form.gps?"border-emerald-700 text-emerald-400 bg-emerald-950/30"
                      :"bg-[rgb(var(--bg3))] border-[rgb(var(--border2))] text-[rgb(var(--text2))] hover:border-emerald-600 hover:text-emerald-400")}>
                    <MapPin size={13}/>
                    {form.gps ? "Aniqlandi" : "Aniqlash"}
                  </button>
                </div>
                {form.gps && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-[rgb(var(--border))]">
                    <iframe src="https://yandex.uz/map-widget/v1/?ll=69.279737%2C41.299496&z=14&l=map"
                      height="140" className="w-full border-none block" title="GPS"/>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2 — Aloqa */}
          {step===1 && (
            <div className="space-y-4 animate-fade-up max-w-lg">
              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Boglanish uchun shaxs</label>
                <input value={form.contact} onChange={e=>set("contact",e.target.value)}
                  placeholder="Toliq ism" className="input w-full text-sm"/>
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">
                  <span className="text-red-400 mr-1">*</span>Telefon raqami
                </label>
                <input type="tel" value={form.phone} onChange={e=>set("phone",e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className={"input w-full text-sm " + (errors.phone?"border-red-500":"")}/>
                {errors.phone && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={11}/>{errors.phone}</p>}
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Eslatma</label>
                <textarea value={form.note} onChange={e=>set("note",e.target.value)}
                  placeholder="Qoshimcha izoh..." rows={3}
                  className="input w-full text-sm resize-none"/>
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-2">
                  <span className="text-red-400 mr-1">*</span>Tashrif kunlari
                </label>
                <div className="flex gap-2 flex-wrap">
                  {days.map(d => (
                    <button key={d} onClick={() => set("days", toggleArr(form.days,d))}
                      className={"text-xs px-3 py-2 rounded-lg border transition-all " +
                        (form.days.includes(d)
                          ?"bg-[rgb(var(--bg4))] border-[rgb(var(--text3))] text-[rgb(var(--text))]"
                          :"bg-[rgb(var(--bg3))] border-[rgb(var(--border))] text-[rgb(var(--text3))] hover:border-[rgb(var(--border2))]")}>
                      {d}
                    </button>
                  ))}
                </div>
                {errors.days && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={11}/>{errors.days}</p>}
              </div>
            </div>
          )}

          {/* Step 3 — Sozlama */}
          {step===2 && (
            <div className="space-y-4 animate-fade-up max-w-lg">
              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-2">
                  <span className="text-red-400 mr-1">*</span>Toifalar
                </label>
                <div className="flex flex-wrap gap-2">
                  {tags.map(t => (
                    <button key={t} onClick={() => set("tags", toggleArr(form.tags,t))}
                      className={"text-xs px-3 py-1.5 rounded-full border transition-all " +
                        (form.tags.includes(t)
                          ?"bg-[rgb(var(--bg4))] border-[rgb(var(--text2))] text-[rgb(var(--text))]"
                          :"bg-[rgb(var(--bg3))] border-[rgb(var(--border))] text-[rgb(var(--text3))] hover:border-[rgb(var(--border2))]")}>
                      {t}
                    </button>
                  ))}
                </div>
                {errors.tags && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={11}/>{errors.tags}</p>}
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">
                  <span className="text-red-400 mr-1">*</span>Hudud
                </label>
                <select value={form.region} onChange={e=>set("region",e.target.value)}
                  className={"input w-full text-sm " + (errors.region?"border-red-500":"")}>
                  <option value="" disabled>Tanlash</option>
                  {regions.map(r => <option key={r}>{r}</option>)}
                </select>
                {errors.region && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={11}/>{errors.region}</p>}
              </div>

              <div>
                <label className="text-xs font-medium text-[rgb(var(--text2))] block mb-1.5">Client toifasi</label>
                <select value={form.clientType} onChange={e=>set("clientType",e.target.value)} className="input w-full text-sm">
                  <option value="" disabled>Tanlash (ixtiyoriy)</option>
                  {clientTypes.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
                <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-1">Sozlamalar</div>
                <Toggle checked={form.active} onChange={v=>set("active",v)} label="Faol holat"/>
                <Toggle checked={form.inRoute} onChange={v=>set("inRoute",v)} label="Marshrutga qoshish"/>
                <Toggle checked={form.sms} onChange={v=>set("sms",v)} label="SMS eslatma"/>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[rgb(var(--bg2))] border-t border-[rgb(var(--border))] flex gap-3">
          <Button disabled={step===0} onClick={() => { if(step>0) setStep(s=>s-1) }} className="flex items-center gap-1.5">
            <ChevronLeft size={14}/>Orqaga
          </Button>
          <Button variant="primary" fullWidth onClick={next} className="flex items-center gap-1.5 justify-center">
            {step===2 ? <><Check size={14}/>Saqlash</> : <>Keyingi<ChevronRight size={14}/></>}
          </Button>
        </div>
      </div>

      {/* Desktop side preview */}
      <div className="hidden lg:flex w-72 bg-[rgb(var(--bg2))] border-l border-[rgb(var(--border))] flex-col p-4 gap-3">
        <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-1">Jonli korinish</div>
        <div className="bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] rounded-xl p-4 flex-1">
          <div className="h-16 bg-[rgb(var(--bg4))] rounded-xl flex items-center justify-center mb-3">
            <Camera size={20} className="text-[rgb(var(--text3))]"/>
          </div>
          <div className="text-sm font-medium text-[rgb(var(--text))] mb-1 min-h-[20px]">{form.name || "Dokon nomi"}</div>
          {form.address && (
            <div className="text-xs text-[rgb(var(--text3))] flex items-center gap-1 mb-1">
              <MapPin size={10}/>{form.address}
            </div>
          )}
          {form.phone && <div className="text-xs text-[rgb(var(--text3))] mb-2">Tel: {form.phone}</div>}
          {form.region && <div className="text-xs text-[rgb(var(--text3))] mb-2">Hudud: {form.region}</div>}
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {form.tags.map(t => (
                <span key={t} className="text-[9px] px-2 py-0.5 bg-[rgb(var(--bg4))] text-[rgb(var(--text3))] rounded-full border border-[rgb(var(--border))]">
                  {t}
                </span>
              ))}
            </div>
          )}
          {form.days.length > 0 && (
            <div className="text-[10px] text-[rgb(var(--text3))]">
              Tashrif: {form.days.join(", ")}
            </div>
          )}

          {/* Completion progress */}
          <div className="mt-3 pt-3 border-t border-[rgb(var(--border))]">
            <div className="flex justify-between text-[10px] text-[rgb(var(--text3))] mb-1">
              <span>Tolik</span>
              <span>{Math.round(([form.name,form.address,form.phone,form.region].filter(Boolean).length/4)*100)}%</span>
            </div>
            <div className="h-1 bg-[rgb(var(--bg4))] rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{width:([form.name,form.address,form.phone,form.region].filter(Boolean).length/4*100)+"%"}}/>
            </div>
          </div>
        </div>
        <button onClick={() => nav("/agent")}
          className="text-xs text-[rgb(var(--text3))] hover:text-red-400 transition-colors text-center py-1.5">
          Bekor qilish
        </button>
      </div>
    </div>
  )
}
