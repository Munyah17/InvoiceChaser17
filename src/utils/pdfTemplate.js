import autoTable from 'jspdf-autotable'

/**
 * Shared branded PDF template — every generated document in the app
 * (invoices, quotations, proformas, credit/debit notes, BOM/BOQ)
 * renders through these helpers so they all share one visual language.
 *
 * Palette mirrors tailwind.config.js: navy #060a13, brand blue #1d5bf0.
 */

const NAVY = [10, 16, 30]        // #0a101e — band
const NAVY_DEEP = [6, 10, 19]    // #060a13 — header fill
const BRAND = [29, 91, 240]      // #1d5bf0 — accent
const BRAND_LIGHT = [232, 239, 255]
const INK = [15, 23, 42]
const MUTED = [100, 116, 139]
const FAINT = [148, 163, 184]
const BORDER = [226, 232, 240]
const ROW_ALT = [248, 250, 252]
const WHITE = [255, 255, 255]

const M = 14 // page margin, mm

const STATUS_TONES = {
  paid:      { fg: [21, 128, 61],  bg: [220, 252, 231] },
  completed: { fg: [21, 128, 61],  bg: [220, 252, 231] },
  overdue:   { fg: [185, 28, 28],  bg: [254, 226, 226] },
  pending:   { fg: [180, 83, 9],   bg: [254, 243, 199] },
  draft:     { fg: [71, 85, 105],  bg: [241, 245, 249] },
  cancelled: { fg: [71, 85, 105],  bg: [241, 245, 249] },
  default:   { fg: [71, 85, 105],  bg: [241, 245, 249] },
}

function logoFormat(dataUrl) {
  return String(dataUrl).startsWith('data:image/png') ? 'PNG' : 'JPEG'
}

/**
 * Navy header band: logo/monogram + company block (left),
 * document title + number + status pill (right).
 * Returns the Y coordinate where page content should start.
 */
export function drawHeader(doc, { title, docNumber, logo, companyName, companyLines = [], status }) {
  const pageW = doc.internal.pageSize.getWidth()

  doc.setFillColor(...NAVY_DEEP)
  doc.rect(0, 0, pageW, 42, 'F')
  doc.setFillColor(...BRAND)
  doc.rect(0, 42, pageW, 1.4, 'F')

  let leftX = M
  if (logo) {
    doc.setFillColor(...WHITE)
    doc.roundedRect(M, 9, 24, 24, 3, 3, 'F')
    try {
      doc.addImage(logo, logoFormat(logo), M + 2, 11, 20, 20)
    } catch {
      // unparseable image — white tile still looks intentional
    }
    leftX = M + 30
  }

  const name = companyName || 'InvoiceChaser'
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(11)
  doc.setTextColor(...WHITE)
  doc.text(String(name), leftX, 17)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7.5)
  doc.setTextColor(...FAINT)
  companyLines.filter(Boolean).slice(0, 4).forEach((line, i) => {
    doc.text(String(line), leftX, 23 + i * 4)
  })

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(19)
  doc.setTextColor(...WHITE)
  doc.text(String(title).toUpperCase(), pageW - M, 19, { align: 'right' })

  if (docNumber) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9)
    doc.setTextColor(...BRAND_LIGHT)
    doc.text(`# ${docNumber}`, pageW - M, 26.5, { align: 'right' })
  }

  if (status?.text) {
    const tone = STATUS_TONES[status.tone || status.text] || STATUS_TONES.default
    const label = String(status.text).toUpperCase()
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7)
    const pillW = doc.getTextWidth(label) + 9
    doc.setFillColor(...tone.bg)
    doc.roundedRect(pageW - M - pillW, 30, pillW, 6.5, 3.2, 3.2, 'F')
    doc.setTextColor(...tone.fg)
    doc.text(label, pageW - M - pillW / 2, 34.4, { align: 'center' })
  }

  return 54
}

/**
 * "BILL TO" / "FROM" style block: small-caps label, bold name, muted detail lines.
 * Returns the Y below the block.
 */
export function drawParty(doc, y, { label, name, lines = [] }, x = M) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(7.5)
  doc.setTextColor(...BRAND)
  doc.text(label.toUpperCase(), x, y)

  doc.setFontSize(10.5)
  doc.setTextColor(...INK)
  doc.text(String(name || '—'), x, y + 6)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(...MUTED)
  let cy = y + 11.5
  lines.filter(Boolean).forEach(line => {
    doc.text(String(line), x, cy)
    cy += 4.5
  })
  return cy
}

/**
 * Right-aligned label/value meta list (dates, refs, PO numbers).
 * Returns the Y below the list.
 */
export function drawMetaList(doc, y, rows) {
  const pageW = doc.internal.pageSize.getWidth()
  let my = y
  rows.filter(([, v]) => v !== null && v !== undefined && v !== '').forEach(([label, value]) => {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7.5)
    doc.setTextColor(...MUTED)
    doc.text(String(label).toUpperCase(), pageW - M - 45, my)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8.5)
    doc.setTextColor(...INK)
    doc.text(String(value), pageW - M, my, { align: 'right' })
    my += 5.5
  })
  return my
}

/**
 * Branded line-items table. Returns finalY (bottom of table).
 */
export function drawItemsTable(doc, startY, { head, body, columnStyles = {} }) {
  autoTable(doc, {
    startY,
    head: [head],
    body,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.5,
      textColor: INK,
      cellPadding: { top: 3, bottom: 3, left: 3, right: 3 },
      lineColor: BORDER,
      lineWidth: 0.2,
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: NAVY,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 7.5,
      cellPadding: { top: 3.5, bottom: 3.5, left: 3, right: 3 },
    },
    alternateRowStyles: { fillColor: ROW_ALT },
    columnStyles,
    margin: { left: M, right: M, top: 44 },
  })
  return doc.lastAutoTable.finalY
}

/**
 * Right-aligned totals block. `rows` = [{ label, value }];
 * mark the summary line with { label, value, total: true } for the navy bar.
 * Returns the Y below the block.
 */
export function drawTotals(doc, startY, rows) {
  const pageW = doc.internal.pageSize.getWidth()
  const rightX = pageW - M
  const boxW = 82
  let y = startY + 3

  rows.filter(r => !r.total).forEach(({ label, value }) => {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    doc.setTextColor(...MUTED)
    doc.text(String(label), rightX - 45, y)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...INK)
    doc.text(String(value), rightX, y, { align: 'right' })
    doc.setDrawColor(...BORDER)
    doc.setLineWidth(0.2)
    doc.line(rightX - boxW, y + 2.4, rightX, y + 2.4)
    y += 6.8
  })

  const totalRow = rows.find(r => r.total)
  if (totalRow) {
    y += 2
    doc.setFillColor(...NAVY)
    doc.roundedRect(rightX - boxW, y - 5, boxW, 9.5, 2, 2, 'F')
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(...WHITE)
    doc.text(String(totalRow.label).toUpperCase(), rightX - boxW + 4, y + 1.2)
    doc.text(String(totalRow.value), rightX - 4, y + 1.2, { align: 'right' })
    y += 10
  }
  return y + 4
}

/**
 * Left-column note sections (Notes, Terms, Payment method).
 * `sections` = [{ heading, body }]; empties are skipped.
 * Sits beside the totals block (wrapped to ~112mm). Returns end Y.
 */
export function drawNotes(doc, startY, sections) {
  let y = startY + 3
  sections.filter(s => s.body && String(s.body).trim()).forEach(({ heading, body }) => {
    if (y > 255) {
      doc.addPage()
      y = 20
    }
    doc.setFillColor(...BRAND)
    doc.rect(M, y - 3.6, 1.6, 4.6, 'F')
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7.5)
    doc.setTextColor(...MUTED)
    doc.text(heading.toUpperCase(), M + 4.5, y)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    doc.setTextColor(...INK)
    const lines = doc.splitTextToSize(String(body), 112)
    doc.text(lines, M + 4.5, y + 5)
    y += 9 + lines.length * 3.8
  })
  return y
}

/**
 * Footer rule + branding on every page. Call last, before doc.save().
 */
export function drawFooter(doc, text = 'Generated with InvoiceChaser') {
  const pageW = doc.internal.pageSize.getWidth()
  const pages = doc.internal.getNumberOfPages()
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i)
    doc.setDrawColor(...BORDER)
    doc.setLineWidth(0.2)
    doc.line(M, 285, pageW - M, 285)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7)
    doc.setTextColor(...FAINT)
    doc.text(text, M, 290)
    doc.text(`Page ${i} of ${pages}`, pageW - M, 290, { align: 'right' })
  }
}
