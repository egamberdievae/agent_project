export const currentUser = {
  admin: { id: 1, name: 'Aziz Karimov', role: 'admin', avatar: 'AK', email: 'admin@saletrack.uz' },
  agent1: { id: 2, name: 'Jasur Toshmatov', role: 'agent', avatar: 'JT', email: 'jasur@saletrack.uz', zone: 'Yunusobod' },
  agent2: { id: 3, name: 'Malika Karimova', role: 'agent', avatar: 'MK', email: 'malika@saletrack.uz', zone: 'Chilonzor' },
}

export const agents = [
  { id: 2, name: 'Jasur Toshmatov', avatar: 'JT', zone: 'Yunusobod', status: 'online', todaySales: 12, monthlySales: 287, stores: 32, kpi: 'A', lat: 41.328, lng: 69.279 },
  { id: 3, name: 'Malika Karimova', avatar: 'MK', zone: 'Chilonzor', status: 'online', todaySales: 9, monthlySales: 241, stores: 29, kpi: 'B+', lat: 41.299, lng: 69.220 },
  { id: 4, name: 'Sardor Rahimov', avatar: 'SR', zone: 'Sergeli', status: 'away', todaySales: 6, monthlySales: 186, stores: 22, kpi: 'B', lat: 41.260, lng: 69.295 },
  { id: 5, name: 'Bobur Usmonov', avatar: 'BU', zone: 'Mirzo Ulugbek', status: 'online', todaySales: 15, monthlySales: 312, stores: 28, kpi: 'A+', lat: 41.310, lng: 69.250 },
  { id: 6, name: 'Zulfiya Azimova', avatar: 'ZA', zone: 'Shayxontohur', status: 'online', todaySales: 11, monthlySales: 261, stores: 24, kpi: 'A', lat: 41.285, lng: 69.270 },
]

export const stores = [
  { id: 1, name: 'Baraka Supermarket', legal: 'Baraka Trade LLC', address: 'Chilonzor, 9-kvartal', district: 'Chilonzor', contact: 'Hamid Nazarov', phone: '+998901234567', type: 'Supermarket', category: 'A', agentId: 3, status: 'active', lastVisit: '2026-06-04', monthlySales: 1200000, debt: 4200000, visitDays: ['Mon','Tue','Wed','Thu','Fri'], lat: 41.299, lng: 69.220 },
  { id: 2, name: 'Hamza Market', legal: '', address: 'Yunusobod, 14-mavze', district: 'Yunusobod', contact: 'Hamza Toshev', phone: '+998901234568', type: 'Mini market', category: 'B', agentId: 2, status: 'active', lastVisit: '2026-06-03', monthlySales: 870000, debt: 1850000, visitDays: ['Mon','Wed','Fri'], lat: 41.328, lng: 69.279 },
  { id: 3, name: 'Fresh Bozor', legal: '', address: 'Sergeli, 18-kvart.', district: 'Sergeli', contact: 'Sarvar Karimov', phone: '+998901234569', type: 'Bozor', category: 'C', agentId: 4, status: 'low_visit', lastVisit: '2026-06-01', monthlySales: 450000, debt: 900000, visitDays: ['Tue','Thu'], lat: 41.260, lng: 69.295 },
  { id: 4, name: "O'zbekiston Do'koni", legal: '', address: 'Mirzo Ulugbek, 5', district: 'Mirzo Ulugbek', contact: 'Ulugbek Nazarov', phone: '+998901234570', type: "Do'kon", category: 'A', agentId: 5, status: 'debt', lastVisit: '2026-06-04', monthlySales: 2100000, debt: 2100000, visitDays: ['Mon','Tue','Wed','Thu','Fri'], lat: 41.310, lng: 69.250 },
  { id: 5, name: 'Nur Market', legal: '', address: 'Shayxontohur, 7', district: 'Shayxontohur', contact: 'Nurbek Toshev', phone: '+998901234571', type: 'Mini market', category: 'B', agentId: 6, status: 'active', lastVisit: '2026-06-02', monthlySales: 640000, debt: 640000, visitDays: ['Mon','Wed','Fri'], lat: 41.285, lng: 69.270 },
  { id: 6, name: 'Saodat Mini Market', legal: '', address: 'Uchtepa, 12', district: 'Uchtepa', contact: 'Saodat Yusupova', phone: '+998901234572', type: 'Mini market', category: 'C', agentId: 2, status: 'active', lastVisit: '2026-06-04', monthlySales: 380000, debt: 0, visitDays: ['Tue','Thu','Sat'], lat: 41.315, lng: 69.240 },
]

export const products = [
  { id: 1, name: 'Arzon guruch 5kg', category: 'Oziq-ovqat', price: 42000, stock: 320, maxStock: 400, unit: 'kg', image: null },
  { id: 2, name: 'Coca-Cola 1.5L', category: 'Ichimlik', price: 18000, stock: 48, maxStock: 200, unit: 'dona', image: null },
  { id: 3, name: 'Tuz 1kg', category: 'Oziq-ovqat', price: 4500, stock: 500, maxStock: 500, unit: 'kg', image: null },
  { id: 4, name: "O'simlik yog'i 1L", category: 'Oziq-ovqat', price: 28000, stock: 30, maxStock: 200, unit: 'l', image: null },
  { id: 5, name: 'Un 2kg', category: 'Oziq-ovqat', price: 12000, stock: 0, maxStock: 300, unit: 'kg', image: null },
  { id: 6, name: 'Choy 100g', category: 'Ichimlik', price: 22000, stock: 210, maxStock: 300, unit: 'g', image: null },
  { id: 7, name: 'Pepsi 0.5L', category: 'Ichimlik', price: 8000, stock: 180, maxStock: 300, unit: 'dona', image: null },
  { id: 8, name: 'Makaron 400g', category: 'Oziq-ovqat', price: 9500, stock: 22, maxStock: 200, unit: 'g', image: null },
  { id: 9, name: 'Shampun 400ml', category: 'Maishiy', price: 35000, stock: 85, maxStock: 150, unit: 'ml', image: null },
  { id: 10, name: 'Kir yuvish kukuni', category: 'Maishiy', price: 28000, stock: 60, maxStock: 200, unit: 'kg', image: null },
  { id: 11, name: 'Lipton choy', category: 'Ichimlik', price: 45000, stock: 120, maxStock: 200, unit: 'dona', image: null },
  { id: 12, name: 'Mineral suv 1.5L', category: 'Ichimlik', price: 6000, stock: 350, maxStock: 500, unit: 'dona', image: null },
]

export const debtors = [
  { id: 1, storeId: 1, storeName: 'Baraka Supermarket', amount: 4200000, lastPayment: '2025-05-18', daysOverdue: 47, progress: 85, agentId: 3 },
  { id: 2, storeId: 4, storeName: "O'zbekiston Do'koni", amount: 2100000, lastPayment: '2025-05-10', daysOverdue: 55, progress: 95, agentId: 5 },
  { id: 3, storeId: 2, storeName: 'Hamza Market', amount: 1850000, lastPayment: '2025-05-25', daysOverdue: 22, progress: 55, agentId: 2 },
  { id: 4, storeId: 3, storeName: 'Fresh Bozor', amount: 900000, lastPayment: '2025-06-01', daysOverdue: -3, progress: 30, agentId: 4 },
  { id: 5, storeId: 5, storeName: 'Nur Market', amount: 640000, lastPayment: '2025-05-20', daysOverdue: 15, progress: 45, agentId: 6 },
]

export const salesData = {
  monthly: [1200, 1580, 1340, 1750, 1920, 2847],
  monthLabels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn'],
  weekly: [380, 420, 510, 340, 480, 280, 0],
  weekLabels: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'],
  agentWeekly: [8, 11, 9, 13, 10, 12, 0],
}

export const todayRoute = [
  { storeId: 1, storeName: 'Baraka Supermarket', address: 'Chilonzor, 9-kvartal', status: 'done', distance: '0.8 km' },
  { storeId: 2, storeName: 'Hamza Market', address: 'Yunusobod, 14-mavze', status: 'done', distance: '1.2 km' },
  { storeId: 3, storeName: 'Fresh Bozor', address: 'Sergeli, 18-kvart.', status: 'current', distance: '2.4 km' },
  { storeId: 5, storeName: 'Nur Market', address: 'Shayxontohur, 7', status: 'pending', distance: '3.1 km' },
  { storeId: 4, storeName: "O'zbekiston Do'koni", address: 'Mirzo Ulugbek, 5', status: 'urgent', distance: '4.0 km' },
  { storeId: 6, storeName: 'Saodat Mini Market', address: 'Uchtepa, 12', status: 'pending', distance: '5.2 km' },
]

export const salesLog = [
  { time: '10:14', store: 'Baraka SM', item: 'Guruch 5kg ×10', amount: 420000 },
  { time: '11:30', store: 'Hamza Market', item: 'Choy ×5', amount: 110000 },
  { time: '12:45', store: 'Baraka SM', item: 'Tuz ×20', amount: 90000 },
  { time: '13:20', store: 'Hamza Market', item: "Yog' ×8", amount: 224000 },
  { time: '14:05', store: 'Fresh Bozor', item: 'Choy ×3', amount: 66000 },
]

export const accounts = {
  admin: { password: 'admin123', role: 'admin' },
  agent1: { password: 'agent123', role: 'agent' },
  agent2: { password: 'agent123', role: 'agent' },
}

export const formatMoney = (n) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K'
  return n.toLocaleString()
}

export const getStockStatus = (stock, max) => {
  const pct = stock / max
  if (stock === 0) return { label: 'Tugagan', color: 'red', pct: 0 }
  if (pct < 0.2) return { label: `${stock} ta`, color: 'amber', pct }
  return { label: `${stock} ta`, color: 'green', pct }
}
