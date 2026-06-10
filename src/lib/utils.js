import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) { return twMerge(clsx(inputs)) }

export function formatMoney(num) {
  if (!num && num !== 0) return "0"
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M"
  if (num >= 1_000) return Math.round(num / 1_000) + "K"
  return num.toLocaleString()
}

export function formatDate(dateStr) {
  if (!dateStr) return "-"
  return new Date(dateStr).toLocaleDateString("uz-UZ", { day:"numeric", month:"short", year:"numeric" })
}

export function debounce(fn, delay) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

export function truncate(str, n = 30) {
  return str?.length > n ? str.slice(0, n) + "..." : str
}
