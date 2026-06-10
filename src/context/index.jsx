import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()
const AuthContext = createContext()

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('st_theme')
    return saved ? saved === 'dark' : true
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('st_theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(d => !d) }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('st_user_data')) } catch { return null }
  })

  const login = (userData) => {
    setUser(userData)
    localStorage.setItem('st_user_data', JSON.stringify(userData))
    localStorage.setItem('st_role', userData.role)
  }

  const logout = () => {
    setUser(null)
    localStorage.clear()
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
export const useAuth = () => useContext(AuthContext)
