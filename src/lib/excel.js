import * as XLSX from "xlsx"

export function exportToExcel(data, filename, sheetName = "Sheet1") {
  const ws = XLSX.utils.json_to_sheet(data)
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, sheetName)
  
  // Auto column width
  const colWidths = Object.keys(data[0] || {}).map(key => ({
    wch: Math.max(key.length, ...data.map(row => String(row[key] || "").length))
  }))
  ws["!cols"] = colWidths
  
  XLSX.writeFile(wb, `${filename}.xlsx`)
}

export function exportStoresToExcel(stores) {
  const data = stores.map(s => ({
    "Dokon nomi": s.name,
    "Manzil": s.address,
    "Agent": s.agent,
    "Oxirgi tashrif": s.lastVisit,
    "Oylik sotuv (som)": s.monthlySales,
    "Qarz (som)": s.debt,
    "Holat": s.status === "active" ? "Faol" : s.status === "debt" ? "Qarzli" : "Kam tashrif"
  }))
  exportToExcel(data, "dokonlar_" + new Date().toLocaleDateString("uz"), "Dokonlar")
}

export function exportDebtorsToExcel(stores) {
  const data = stores.filter(s => s.debt > 0).map(s => ({
    "Dokon nomi": s.name,
    "Qarz (som)": s.debt,
    "Kunlar": s.debtDays,
    "Holat": s.debtDays > 30 ? "Muddati otgan" : s.debtDays > 10 ? "Muddati yaqin" : "Muddatida"
  }))
  exportToExcel(data, "qarzdorlar_" + new Date().toLocaleDateString("uz"), "Qarzdorlar")
}

export function exportAgentsToExcel(agents) {
  const data = agents.map(a => ({
    "Ism": a.name,
    "Hudud": a.zone,
    "Bugungi sotuv": a.sales,
    "Oylik sotuv": a.monthlySales,
    "KPI": a.kpi,
    "Holat": a.status === "online" ? "Faol" : "Pauzada"
  }))
  exportToExcel(data, "agentlar_" + new Date().toLocaleDateString("uz"), "Agentlar")
}
