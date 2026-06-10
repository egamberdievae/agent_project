import { useState, useEffect } from "react"
import { storesService } from "../services"
import { stores as mockStores } from "../data/mock"
import { useAppStore } from "../store/useAppStore"

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false"

export function useStores(params = {}) {
  const [data, setData] = useState(mockStores)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const addToast = useAppStore(s => s.addToast)

  const fetch = async () => {
    if (USE_MOCK) return
    setLoading(true)
    try {
      const res = await storesService.getAll(params)
      setData(res.data || res)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetch() }, [])

  const create = async (formData) => {
    if (USE_MOCK) {
      const newStore = { ...formData, id: Date.now(), status: "active", debt: 0, debtDays: 0, lastVisit: "Hali yo'q", monthlySales: 0 }
      setData(prev => [...prev, newStore])
      addToast(`${formData.name} qo'shildi!`, "success")
      return newStore
    }
    const res = await storesService.create(formData)
    await fetch()
    addToast(`${formData.name} qo'shildi!`, "success")
    return res
  }

  const update = async (id, formData) => {
    if (USE_MOCK) {
      setData(prev => prev.map(s => s.id === id ? { ...s, ...formData } : s))
      addToast("Do'kon yangilandi!", "success")
      return
    }
    await storesService.update(id, formData)
    await fetch()
    addToast("Do'kon yangilandi!", "success")
  }

  const remove = async (id, name) => {
    if (USE_MOCK) {
      setData(prev => prev.filter(s => s.id !== id))
      addToast(`${name} o'chirildi`, "error")
      return
    }
    await storesService.delete(id)
    await fetch()
    addToast(`${name} o'chirildi`, "error")
  }

  return { data, loading, error, create, update, remove, refetch: fetch }
}
