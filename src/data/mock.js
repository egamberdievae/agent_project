export const agents = [
  { id:1, name:'Jasur Toshmatov', initials:'JT', zone:'Yunusobod', sales:12, monthlySales:287, status:'online', kpi:'A' },
  { id:2, name:'Malika Karimova', initials:'MK', zone:'Chilonzor', sales:9, monthlySales:241, status:'online', kpi:'B+' },
  { id:3, name:'Sardor Rahimov', initials:'SR', zone:'Sergeli', sales:6, monthlySales:186, status:'away', kpi:'B' },
  { id:4, name:'Bobur Usmonov', initials:'BU', zone:'Mirzo Ulugbek', sales:15, monthlySales:312, status:'online', kpi:'A+' },
  { id:5, name:'Zulfiya Azimova', initials:'ZA', zone:'Shayxontohur', sales:11, monthlySales:261, status:'online', kpi:'A' },
]
export const stores = [
  { id:1, name:'Baraka Supermarket', address:'Chilonzor, 9-kvartal', agent:'M. Karimova', lastVisit:'Bugun', monthlySales:1200000, status:'active', debt:4200000, debtDays:47 },
  { id:2, name:'Hamza Market', address:'Yunusobod, 14-mavze', agent:'J. Toshmatov', lastVisit:'Kecha', monthlySales:870000, status:'active', debt:1850000, debtDays:22 },
  { id:3, name:'Fresh Bozor', address:'Sergeli, 18-kvart.', agent:'S. Rahimov', lastVisit:'3 kun oldin', monthlySales:450000, status:'warning', debt:900000, debtDays:3 },
  { id:4, name:"O'zbekiston do'koni", address:'Mirzo Ulugbek, 5', agent:'B. Usmonov', lastVisit:'Bugun', monthlySales:2100000, status:'debt', debt:2100000, debtDays:55 },
  { id:5, name:'Nur Market', address:'Shayxontohur, 7', agent:'Z. Azimova', lastVisit:'2 kun oldin', monthlySales:640000, status:'active', debt:0, debtDays:0 },
  { id:6, name:'Saodat Mini Market', address:'Uchtepa, 12', agent:'J. Toshmatov', lastVisit:'Bugun', monthlySales:380000, status:'active', debt:0, debtDays:0 },
]
export const products = [
  { id:1, name:'Arzon guruch 5kg', category:'Oziq-ovqat', price:42000, stock:320, maxStock:400 },
  { id:2, name:'Coca-Cola 1.5L', category:'Ichimlik', price:18000, stock:48, maxStock:200 },
  { id:3, name:'Tuz 1kg', category:'Oziq-ovqat', price:4500, stock:500, maxStock:500 },
  { id:4, name:"O'simlik yog'i 1L", category:'Oziq-ovqat', price:28000, stock:30, maxStock:200 },
  { id:5, name:'Un 2kg', category:'Oziq-ovqat', price:12000, stock:0, maxStock:300 },
  { id:6, name:'Choy 100g', category:'Ichimlik', price:22000, stock:210, maxStock:300 },
  { id:7, name:'Pepsi 0.5L', category:'Ichimlik', price:8000, stock:180, maxStock:300 },
  { id:8, name:'Makaron 400g', category:'Oziq-ovqat', price:9500, stock:22, maxStock:200 },
]
export const salesData = [
  { month:'Yan', sales:1200, target:1500 },{ month:'Fev', sales:1580, target:1500 },
  { month:'Mar', sales:1340, target:1600 },{ month:'Apr', sales:1750, target:1600 },
  { month:'May', sales:1920, target:1800 },{ month:'Iyn', sales:2847, target:2000 },
]
export const weeklyData = [
  {day:'Du',sales:8},{day:'Se',sales:11},{day:'Ch',sales:9},
  {day:'Pa',sales:13},{day:'Ju',sales:10},{day:'Bu',sales:12},{day:'Sh',sales:0},
]
export const todayRoute = [
  { id:1, name:'Baraka Supermarket', address:'Chilonzor', status:'done', dist:'0.8' },
  { id:2, name:'Hamza Market', address:'Yunusobod', status:'done', dist:'1.2' },
  { id:3, name:'Fresh Bozor', address:'Sergeli', status:'current', dist:'2.4' },
  { id:4, name:'Nur Market', address:'Shayxontohur', status:'pending', dist:'3.1' },
  { id:5, name:"O'zbekiston do'koni", address:'Mirzo Ulugbek', status:'urgent', dist:'4.0' },
  { id:6, name:'Saodat Mini Market', address:'Uchtepa', status:'pending', dist:'5.2' },
]
export const salesLog = [
  { time:'10:14', store:'Baraka SM', item:'Guruch 5kg x10', amount:420000 },
  { time:'11:30', store:'Hamza Market', item:'Choy x5', amount:110000 },
  { time:'12:45', store:'Baraka SM', item:'Tuz x20', amount:90000 },
  { time:'13:20', store:'Hamza Market', item:"Yog' x8", amount:224000 },
  { time:'14:05', store:'Fresh Bozor', item:'Choy x3', amount:66000 },
]
