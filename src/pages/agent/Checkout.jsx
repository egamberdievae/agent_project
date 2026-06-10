import { useNavigate } from "react-router-dom"
import { useAppStore } from "../../store/useAppStore"
import { formatMoney } from "../../lib/utils"
import Button from "../../components/ui/Button"
import { stores } from "../../data/mock"
import { useState } from "react"
import { ShoppingCart, Trash2, Plus, Minus, Check, Store, FileText } from "lucide-react"

export default function AgentCheckout() {
  const nav = useNavigate()
  const { cart, addToCart, removeFromCart, clearCart, addToast } = useAppStore()
  const [selectedStore, setSelectedStore] = useState("")
  const [note, setNote] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const total = cart.reduce((a, c) => a + c.price * c.qty, 0)

  const updateQty = (item, delta) => {
    if (item.qty + delta <= 0) {
      removeFromCart(item.id)
    } else {
      addToCart({ ...item, qty: delta > 0 ? item.qty : item.qty - 2 })
    }
  }

  const submit = () => {
    const err = {}
    if (!selectedStore) err.store = "Do'kon tanlang"
    if (cart.length === 0) err.cart = "Savatda tovar yo'q"
    setErrors(err)
    if (Object.keys(err).length > 0) return

    setSubmitted(true)
    addToast("Buyurtma muvaffaqiyatli yuborildi!", "success")
    setTimeout(() => { clearCart(); nav("/agent") }, 2000)
  }

  if (submitted) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 animate-fade-up">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-950/50 border border-emerald-900/50 flex items-center justify-center mx-auto mb-4">
            <Check size={28} className="text-emerald-400" />
          </div>
          <h2 className="text-lg font-medium text-[rgb(var(--text))] mb-2">Buyurtma yuborildi!</h2>
          <p className="text-sm text-[rgb(var(--text3))]">Bosh sahifaga qaytilmoqda...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 lg:p-5 animate-fade-up">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Buyurtma</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">{cart.length} ta tovar</p>
        </div>
        <Button onClick={() => nav("/agent/catalog")}>
          <ShoppingCart size={13} />Katalogga qaytish
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[rgb(var(--border))] flex items-center justify-between">
              <span className="text-sm font-medium text-[rgb(var(--text))]">Savat</span>
              {cart.length > 0 && (
                <button onClick={() => { clearCart(); addToast("Savat tozalandi","info") }}
                  className="text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-1">
                  <Trash2 size={11} />Tozalash
                </button>
              )}
            </div>
            {cart.length === 0 ? (
              <div className="py-12 text-center">
                <ShoppingCart size={32} className="text-[rgb(var(--text3))] mx-auto mb-3" />
                <p className="text-sm text-[rgb(var(--text3))]">Savat bo'sh</p>
                <button onClick={() => nav("/agent/catalog")}
                  className="mt-3 text-xs text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] underline underline-offset-2">
                  Katalogdan qo'shing
                </button>
              </div>
            ) : (
              <div>
                {cart.map(item => (
                  <div key={item.id} className="flex items-center gap-3 px-4 py-3 border-b border-[rgb(var(--border))] last:border-0">
                    <div className="w-10 h-10 rounded-lg bg-[rgb(var(--bg3))] flex items-center justify-center flex-shrink-0 text-[rgb(var(--text3))] text-lg">
                      📦
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-[rgb(var(--text))] truncate">{item.name}</div>
                      <div className="text-[10px] text-[rgb(var(--text3))]">{formatMoney(item.price)} so'm / dona</div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button onClick={() => updateQty(item, -1)}
                        className="w-6 h-6 rounded-md bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] flex items-center justify-center text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] transition-all">
                        <Minus size={10} />
                      </button>
                      <span className="w-7 text-center text-xs font-mono font-medium text-[rgb(var(--text))]">{item.qty}</span>
                      <button onClick={() => updateQty(item, 1)}
                        className="w-6 h-6 rounded-md bg-[rgb(var(--bg3))] border border-[rgb(var(--border))] flex items-center justify-center text-[rgb(var(--text2))] hover:bg-[rgb(var(--bg4))] transition-all">
                        <Plus size={10} />
                      </button>
                    </div>
                    <div className="text-xs font-mono font-medium text-[rgb(var(--text))] w-16 text-right flex-shrink-0">
                      {formatMoney(item.price * item.qty)}
                    </div>
                    <button onClick={() => removeFromCart(item.id)}
                      className="text-[rgb(var(--text3))] hover:text-red-400 transition-colors flex-shrink-0">
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Note */}
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <FileText size={13} className="text-[rgb(var(--text3))]" />
              <span className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Izoh</span>
            </div>
            <textarea value={note} onChange={e => setNote(e.target.value)}
              placeholder="Buyurtma uchun qo'shimcha izoh..."
              rows={3}
              className="input w-full text-sm resize-none" />
          </div>
        </div>

        {/* Order summary */}
        <div className="space-y-3">
          {/* Store select */}
          <div className={`bg-[rgb(var(--bg2))] border rounded-xl p-4 ${errors.store ? "border-red-500" : "border-[rgb(var(--border))]"}`}>
            <div className="flex items-center gap-2 mb-3">
              <Store size={13} className="text-[rgb(var(--text3))]" />
              <span className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider">Do'kon tanlash</span>
              <span className="text-red-400 text-xs">*</span>
            </div>
            <select value={selectedStore} onChange={e => { setSelectedStore(e.target.value); setErrors(r => ({...r, store:null})) }}
              className={`input w-full text-sm ${errors.store ? "border-red-500" : ""}`}>
              <option value="">-- Do'kon tanlang --</option>
              {stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            {errors.store && <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1">⚠ {errors.store}</p>}
          </div>

          {/* Summary */}
          <div className="bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl p-4">
            <div className="text-xs font-medium text-[rgb(var(--text2))] uppercase tracking-wider mb-3">Jami</div>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-xs text-[rgb(var(--text2))]">
                <span>Tovarlar ({cart.reduce((a,c) => a + c.qty, 0)} dona)</span>
                <span className="font-mono">{formatMoney(total)} so'm</span>
              </div>
              <div className="flex justify-between text-xs text-[rgb(var(--text2))]">
                <span>Yetkazib berish</span>
                <span className="text-emerald-400">Bepul</span>
              </div>
              <div className="h-px bg-[rgb(var(--border))] my-2" />
              <div className="flex justify-between text-sm font-medium text-[rgb(var(--text))]">
                <span>Umumiy</span>
                <span className="font-mono">{formatMoney(total)} so'm</span>
              </div>
            </div>
            {errors.cart && <p className="text-xs text-red-400 mb-3 flex items-center gap-1">⚠ {errors.cart}</p>}
            <Button variant="primary" fullWidth onClick={submit} className="justify-center py-3 text-sm">
              <Check size={14} />Buyurtmani yuborish
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
