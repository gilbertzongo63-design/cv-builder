import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

function oklabToHex(oklabStr) {
  const c = document.createElement('canvas')
  c.width = 1; c.height = 1
  const ctx = c.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = oklabStr
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data
  if (a < 255) return `rgba(${r},${g},${b})`
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

function replaceOklabInNode(doc) {
  const els = doc.querySelectorAll('*')
  for (const el of els) {
    const cs = el.ownerDocument.defaultView?.getComputedStyle(el)
    if (!cs) continue
    const props = ['color', 'backgroundColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'outlineColor']
    for (const prop of props) {
      const val = cs[prop]
      if (val && val.startsWith('oklab(')) {
        const hex = oklabToHex(val)
        if (hex) el.style[prop] = hex
      }
    }
  }
}

export async function exportNodeToPdf(node, filename = 'document.pdf') {
  if (!node) return

  const canvas = await html2canvas(node, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    onclone: (doc) => replaceOklabInNode(doc),
  })

  const imgData = canvas.toDataURL('image/png')

  const pdf = new jsPDF('p', 'mm', 'a4')
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()

  const imgWidth = pageWidth
  const imgHeight = (canvas.height * imgWidth) / canvas.width

  let heightLeft = imgHeight
  let position = 0

  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
  heightLeft -= pageHeight

  while (heightLeft > 0) {
    position = heightLeft - imgHeight
    pdf.addPage()
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight
  }

  pdf.save(filename)
}
