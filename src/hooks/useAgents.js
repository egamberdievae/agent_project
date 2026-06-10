import { useState, useEffect } from "react"
import { agentsService } from "../services"
import { agents as mockAgents } from "../data/mock"
import { useAppStore } from "../store/useAppStore"

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false"

export function useAgents() {
  const [data, setData] = useState(mockAgents)
  const [loading, setLoading] = useState(false)
  const addToast = useAppStore(s => s.addToast)

  const fetch = async () => {
    if (USE_MOCK) return
    setLoading(true)
    try {
      const res = await agentsService.getAll()
      setData(res.data || res)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetch() }, [])

  const create = async (formData) => {
    if (USE_MOCK) {
      const a = { ...formData, id: Date.now(), status: "online", sales: 0, monthlySales: 0, kpi: "B" }
      setData(prev => [...prev, a])
      addToast(`${formData.name} qo'shildi!`, "success")
      return a
    }
    const res = await agentsService.create(formData)
    await fetch()
    return res
  }

  const update = async (id, formData) => {
    if (USE_MOCK) {
      setData(prev => prev.map(a => a.id === id ? { ...a, ...formData } : a))
      addToast("Agent yangilandi!", "success")
      return
    }
    await agentsService.update(id, formData)
    await fetch()
  }

  const remove = async (id, name) => {
    if (USE_MOCK) {
      setData(prev => prev.filter(a => a.id !== id))
      addToast(`${name} o'chirildi`, "error")
      return
    }
    await agentsService.delete(id)
    await fetch()
  }

  return { data, loading, create, update, remove, refetch: fetch }
}
