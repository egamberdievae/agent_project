import { useState, useCallback } from "react"
import { useAppStore } from "../store/useAppStore"

/**
 * Generic hook for API calls with loading, error, success states
 * Usage:
 *   const { execute, loading, error } = useApi(storesService.create)
 *   await execute(formData)
 */
export function useApi(apiFn) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const addToast = useAppStore(s => s.addToast)

  const execute = useCallback(async (...args) => {
    setLoading(true)
    setError(null)
    try {
      const result = await apiFn(...args)
      return result
    } catch (err) {
      const msg = err.message || "Xatolik yuz berdi"
      setError(msg)
      addToast(msg, "error")
      throw err
    } finally {
      setLoading(false)
    }
  }, [apiFn])

  return { execute, loading, error }
}

/**
 * Hook for fetching list data with pagination
 */
export function useFetch(apiFn, params = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetch = useCallback(async (overrideParams) => {
    setLoading(true)
    setError(null)
    try {
      const res = await apiFn({ ...params, ...overrideParams })
      setData(res)
      return res
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [JSON.stringify(params)])

  return { data, loading, error, refetch: fetch }
}
