import * as XLSX from "xlsx"
import { saveAs } from "file-saver"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

// ─── EXCEL EXPORT ────────────────────────────────────────────────────────────
export function exportToExcel(data, columns, filename = "export") {
  const header = columns.map(c => c.label)
  const rows = data.map(row => columns.map(c => {
    const val = typeof c.key === "function" ? c.key(row) : row[c.key]
    return val ?? ""
  }))

  const ws = XLSX.utils.aoa_to_sheet([header, ...rows])

  // Style header row
  const range = XLSX.utils.decode_range(ws["!ref"])
  for (let c = range.s.c; c <= range.e.c; c++) {
    const cell = ws[XLSX.utils.encode_cell({ r: 0, c })]
    if (cell) {
      cell.s = {
        font: { bold: true },
        fill: { fgColor: { rgb: "1A1A1A" } },
      }
    }
  }

  // Auto column widths
  ws["!cols"] = columns.map(col => ({
    wch: Math.max(col.label.length, 14)
  }))

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, "Ma\'lumotlar")
  const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" })
  saveAs(new Blob([buf], { type: "application/octet-stream" }), `${filename}.xlsx`)
}

// ─── PDF EXPORT ───────────────────────────────────────────────────────────────
export function exportToPDF(data, columns, title = "Hisobot", filename = "report") {
  const doc = new jsPDF({ orientation: "landscape" })

  doc.setFontSize(14)
  doc.setTextColor(40)
  doc.text(title, 14, 16)

  doc.setFontSize(9)
  doc.setTextColor(120)
  doc.text(`Sana: ${new Date().toLocaleDateString("uz-UZ")}`, 14, 23)

  autoTable(doc, {
    startY: 28,
    head: [columns.map(c => c.label)],
    body: data.map(row =>
      columns.map(c => typeof c.key === "function" ? c.key(row) : (row[c.key] ?? ""))
    ),
    styles: { fontSize: 9, cellPadding: 4 },
    headStyles: { fillColor: [26, 26, 26], textColor: [240, 240, 240], fontStyle: "bold" },
    alternateRowStyles: { fillColor: [248, 248, 248] },
    margin: { left: 14, right: 14 },
  })

  doc.save(`${filename}.pdf`)
}

// ─── PRESET EXPORT CONFIGS ────────────────────────────────────────────────────
export const EXPORT_CONFIGS = {
  stores: {
    columns: [
      { label: "Do\'kon nomi", key: "name" },
      { label: "Manzil", key: "address" },
      { label: "Agent", key: "agent" },
      { label: "Oxirgi tashrif", key: "lastVisit" },
      { label: "Oy sotuvlari", key: row => row.monthlySales?.toLocaleString() },
      { label: "Holat", key: row => ({ active:"Faol", warning:"Kam tashrif", debt:"Qarzli" })[row.status] },
    ],
    title: "Do\'konlar ro\'yxati",
    filename: "dokonlar",
  },
  products: {
    columns: [
      { label: "Tovar nomi", key: "name" },
      { label: "Kategoriya", key: "category" },
      { label: "Narxi", key: row => row.price?.toLocaleString() + " so\'m" },
      { label: "Qoldiq", key: row => row.stock + " ta" },
      { label: "Holat", key: row => row.stock === 0 ? "Tugagan" : row.stock / row.maxStock < 0.2 ? "Kam" : "Yetarli" },
    ],
    title: "Tovarlar katalogi",
    filename: "katalog",
  },
  debts: {
    columns: [
      { label: "Do\'kon", key: "name" },
      { label: "Qarz summasi", key: row => row.debt?.toLocaleString() + " so\'m" },
      { label: "Muddati (kun)", key: "debtDays" },
      { label: "Holat", key: row => row.debtDays > 30 ? "Kritik" : row.debtDays > 10 ? "O\'rta" : "Normal" },
    ],
    title: "Qarzdorlar ro\'yxati",
    filename: "qarzdorlar",
  },
  agents: {
    columns: [
      { label: "Agent", key: "name" },
      { label: "Hudud", key: "zone" },
      { label: "Bugun", key: row => row.sales + " ta" },
      { label: "Oylik sotuv", key: row => row.monthlySales + " ta" },
      { label: "KPI", key: "kpi" },
      { label: "Holat", key: row => row.status === "online" ? "Faol" : "Away" },
    ],
    title: "Agentlar ro\'yxati",
    filename: "agentlar",
  },
}
