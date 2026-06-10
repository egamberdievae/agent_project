import { useState, useEffect } from "react"
import { productsService } from "../services"
import { products as mockProducts } from "../data/mock"
import { useAppStore } from "../store/useAppStore"

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false"

export function useProducts(params = {}) {
  const [data, setData] = useState(mockProducts)
  const [loading, setLoading] = useState(false)
  const addToast = useAppStore(s => s.addToast)

  const fetch = async () => {
    if (USE_MOCK) return
    setLoading(true)
    try {
      const res = await productsService.getAll(params)
      setData(res.data || res)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetch() }, [])

  const create = async (formData) => {
    if (USE_MOCK) {
      const p = { ...formData, id: Date.now(), maxStock: Number(formData.stock) * 2 }
      setData(prev => [...prev, p])
      addToast(`${formData.name} qo'shildi!`, "success")
      return p
    }
    const res = await productsService.create(formData)
    await fetch()
    addToast(`${formData.name} qo'shildi!`, "success")
    return res
  }

  const update = async (id, formData) => {
    if (USE_MOCK) {
      setData(prev => prev.map(p => p.id === id ? { ...p, ...formData } : p))
      addToast("Tovar yangilandi!", "success")
      return
    }
    await productsService.update(id, formData)
    await fetch()
  }

  const remove = async (id, name) => {
    if (USE_MOCK) {
      setData(prev => prev.filter(p => p.id !== id))
      addToast(`${name} o'chirildi`, "error")
      return
    }
    await productsService.delete(id)
    await fetch()
  }

  return { data, loading, create, update, remove, refetch: fetch }
}
