import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { products } from "../../data/mock"
import { formatMoney } from "../../lib/utils"
import SearchBar from "../../components/ui/SearchBar"
import { useAppStore } from "../../store/useAppStore"
import { Package, Plus, Minus, ShoppingCart, ChevronRight } from "lucide-react"

const cats = ["Barchasi","Oziq-ovqat","Ichimlik","Sanoat","Maishiy"]

export default function AgentCatalog() {
  const nav = useNavigate()
  const { addToCart, removeFromCart, cart, addToast } = useAppStore()
  const [search, setSearch] = useState("")
  const [cat, setCat] = useState("Barchasi")

  const filtered = products.filter(p =>
    (cat === "Barchasi" || p.category === cat) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const cartTotal = cart.reduce((a, c) => a + c.qty, 0)
  const cartSum = cart.reduce((a, c) => a + c.price * c.qty, 0)

  const getCartItem = (id) => cart.find(c => c.id === id)

  const handleAdd = (p) => {
    addToCart(p)
    addToast(`${p.name} savatga qo'shildi`, "success")
  }

  const handleRemove = (p) => {
    const item = getCartItem(p.id)
    if (item && item.qty > 1) {
      addToCart({ ...p, qty: item.qty - 2 })
    } else {
      removeFromCart(p.id)
    }
  }

  const stockColor = (p) => p.stock === 0 ? "text-red-400" : p.stock / p.maxStock < 0.2 ? "text-amber-400" : "text-emerald-400"
  const barColor = (p) => p.stock === 0 ? "bg-red-500" : p.stock / p.maxStock < 0.2 ? "bg-amber-500" : "bg-emerald-500"

  return (
    <div className="p-4 lg:p-5 animate-fade-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-base font-medium text-[rgb(var(--text))]">Katalog</h1>
          <p className="text-xs text-[rgb(var(--text3))] mt-0.5">{products.length} ta tovar</p>
        </div>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Tovar qidirish..." className="mb-3" />

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`text-xs px-3 py-1.5 rounded-full border flex-shrink-0 transition-all ${
              cat === c
                ? "bg-[rgb(var(--text))] text-[rgb(var(--bg))] border-[rgb(var(--text))]"
                : "bg-[rgb(var(--bg3))] text-[rgb(var(--text3))] border-[rgb(var(--border))] hover:border-[rgb(var(--border2))]"
            }`}>{c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-20 lg:mb-4">
        {filtered.map(p => {
          const inCart = getCartItem(p.id)
          return (
            <div key={p.id} className={`bg-[rgb(var(--bg2))] border border-[rgb(var(--border))] rounded-xl overflow-hidden transition-all hover:border-[rgb(var(--border2))] ${p.stock === 0 ? "opacity-60" : ""}`}>
              <div className="h-16 bg-[rgb(var(--bg3))] flex items-center justify-center border-b border-[rgb(var(--border))]">
                <Package size={26} className="text-[rgb(var(--bg4))]" />
              </div>
              <div className="p-3">
                <div className="text-xs font-medium text-[rgb(var(--text))] truncate mb-0.5">{p.name}</div>
                <div className="text-[10px] text-[rgb(var(--text3))] mb-2">{p.category}</div>
                <div className="text-sm font-medium font-mono text-[rgb(var(--text))] mb-1">{formatMoney(p.price)}</div>
                <div className={`text-[10px] mb-1.5 ${stockColor(p)}`}>
                  {p.stock === 0 ? "Tugagan" : `${p.stock} ta`}
                </div>
                <div className="h-1 bg-[rgb(var(--bg4))] rounded-full overflow-hidden mb-3">
                  <div className={`h-full rounded-full ${barColor(p)}`}
                    style={{ width: (p.stock / p.maxStock * 100) + "%" }} />
                </div>

                {/* Add/Remove buttons */}
                {p.stock > 0 && (
                  inCart ? (
                    <div className="flex items-center justify-between bg-[rgb(var(--bg3))] rounded-lg border border-[rgb(var(--border2))] px-2 py-1.5">
                      <button onClick={() => handleRemove(p)}
                        className="w-5 h-5 flex items-center justify-center rounded text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] transition-colors">
                        <Minus size={11} />
                      </button>
                      <span className="text-xs font-mono font-medium text-[rgb(var(--text))]">{inCart.qty}</span>
                      <button onClick={() => handleAdd(p)}
                        className="w-5 h-5 flex items-center justify-center rounded text-[rgb(var(--text2))] hover:text-[rgb(var(--text))] transition-colors">
                        <Plus size={11} />
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => handleAdd(p)}
                      className="w-full py-1.5 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1 transition-all bg-[rgb(var(--bg3))] border border-[rgb(var(--border2))] text-[rgb(var(--text2))] hover:bg-[rgb(var(--text))] hover:text-[rgb(var(--bg))] hover:border-[rgb(var(--text))]">
                      <Plus size={11} />Qo'shish
                    </button>
                  )
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Floating cart bar */}
      {cartTotal > 0 && (
        <div className="fixed bottom-16 lg:bottom-4 left-4 right-4 lg:left-auto lg:right-6 lg:w-80 z-30 animate-fade-up">
          <button onClick={() => nav("/agent/checkout")}
            className="w-full flex items-center gap-3 bg-[rgb(var(--text))] text-[rgb(var(--bg))] rounded-2xl px-4 py-3.5 shadow-2xl hover:opacity-90 transition-all">
            <div className="w-8 h-8 rounded-xl bg-[rgb(var(--bg))]/20 flex items-center justify-center flex-shrink-0">
              <ShoppingCart size={16} />
            </div>
            <div className="flex-1 text-left">
              <div className="text-sm font-medium">{cartTotal} ta tovar</div>
              <div className="text-xs opacity-75">{formatMoney(cartSum)} so'm</div>
            </div>
            <div className="flex items-center gap-1 text-sm font-medium opacity-80">
              Buyurtma<ChevronRight size={14} />
            </div>
          </button>
        </div>
      )}
    </div>
  )
}
