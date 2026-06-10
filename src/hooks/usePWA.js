import { useEffect } from "react"

export function usePWA() {
  useEffect(() => {
    // Register service worker
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("/sw.js")
          .then(reg => console.log("SW registered:", reg.scope))
          .catch(err => console.log("SW registration failed:", err))
      })
    }

    // Install prompt
    let deferredPrompt
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault()
      deferredPrompt = e
      // Show install button if needed
      window.deferredInstallPrompt = deferredPrompt
    })
  }, [])
}
