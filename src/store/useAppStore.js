import { create } from 'zustand'

export const useAppStore = create((set, get) => ({
  // Auth
  user: JSON.parse(localStorage.getItem('st_user_data') || 'null'),
  setUser: (user) => {
    localStorage.setItem('st_user_data', JSON.stringify(user))
    set({ user })
  },
  logout: () => {
    localStorage.removeItem('st_user_data')
    set({ user: null })
  },

  // Theme
  theme: localStorage.getItem('theme') || 'dark',
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    localStorage.setItem('theme', next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    set({ theme: next })
  },

  // Notifications
  notifications: [
    { id:1, text:"Baraka Supermarket qarzini to'ladi", time:"10 min", read:false },
    { id:2, text:"Yangi do'kon qo'shildi: Nur Market", time:"1 soat", read:false },
    { id:3, text:"Sardor Rahimov marshrut boshladi", time:"2 soat", read:true },
  ],
  markAllRead: () => set(s => ({ notifications: s.notifications.map(n => ({...n, read:true})) })),

  // Cart (agent)
  cart: [],
  addToCart: (product) => set(s => {
    const ex = s.cart.find(c => c.id === product.id)
    if (ex) return { cart: s.cart.map(c => c.id === product.id ? {...c, qty: c.qty+1} : c) }
    return { cart: [...s.cart, {...product, qty:1}] }
  }),
  removeFromCart: (id) => set(s => ({ cart: s.cart.filter(c => c.id !== id) })),
  clearCart: () => set({ cart: [] }),

  // Stores (for new store form)
  newStoreForm: { name:'', address:'', phone:'', contact:'', note:'', days:['Du','Se','Ch','Pa','Ju'], tags:['Supermarket'], region:'', clientType:'', lat:null, lng:null },
  updateNewStore: (field, value) => set(s => ({ newStoreForm: {...s.newStoreForm, [field]: value} })),
  resetNewStore: () => set({ newStoreForm: { name:'', address:'', phone:'', contact:'', note:'', days:['Du','Se','Ch','Pa','Ju'], tags:['Supermarket'], region:'', clientType:'', lat:null, lng:null } }),

  // Toast
  toasts: [],
  addToast: (msg, type='success') => {
    const id = Date.now()
    set(s => ({ toasts: [...s.toasts, { id, msg, type }] }))
    setTimeout(() => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })), 3000)
  },
}))
