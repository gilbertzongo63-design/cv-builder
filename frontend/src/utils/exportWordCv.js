import { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType, TableLayoutType, AlignmentType, BorderStyle, HeightRule, TabStopType } from 'docx'
import { saveAs } from 'file-saver'
import { THEMES } from '../data/defaultData'

const PAGE_MARGIN = 720
const PAGE_H = 16838
const USABLE_W = 11906 - PAGE_MARGIN * 2
const USABLE_H = PAGE_H - PAGE_MARGIN * 2

function M(children) {
  return new Paragraph({ spacing: { before: 0, after: 0, line: 276 }, children })
}

function getImageInfo(dataUrl) {
  const mime = dataUrl.split(';')[0].split(':')[1] || 'image/png'
  const type = mime.split('/')[1] || 'png'
  const b64 = dataUrl.replace(/^data:image\/\w+;base64,/, '')
  const raw = atob(b64)
  const arr = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i)
  return { arr, type }
}

async function photoToImageRun(photoUrl, targetSize = 140) {
  const img = new Image()
  await new Promise((resolve, reject) => {
    img.onload = resolve
    img.onerror = reject
    img.src = photoUrl
  })

  const side = Math.min(img.naturalWidth, img.naturalHeight)
  const sx = (img.naturalWidth - side) / 2
  const sy = (img.naturalHeight - side) / 2

  const scale = 3
  const canvas = document.createElement('canvas')
  canvas.width = targetSize * scale
  canvas.height = targetSize * scale
  const ctx = canvas.getContext('2d')

  ctx.beginPath()
  ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2, 0, Math.PI * 2)
  ctx.closePath()
  ctx.clip()
  ctx.drawImage(img, sx, sy, side, side, 0, 0, canvas.width, canvas.height)

  ctx.lineWidth = scale * 4
  ctx.strokeStyle = '#FFFFFF'
  ctx.beginPath()
  ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2 - ctx.lineWidth / 2, 0, Math.PI * 2)
  ctx.stroke()

  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
  const buffer = await blob.arrayBuffer()

  return new ImageRun({ data: buffer, transformation: { width: targetSize, height: targetSize }, type: 'png' })
}

const LEFT_BAR_WIDTH = 3300

function skillBar(level, filledColor, emptyColor) {
  const levelPercent = Math.min(Math.max((level / 5) * 100, 0), 100)
  let filled = Math.round((LEFT_BAR_WIDTH * levelPercent) / 100)
  let empty = LEFT_BAR_WIDTH - filled
  if (filled < 1) { filled = 1; empty = LEFT_BAR_WIDTH - 1 }
  if (empty < 1) { empty = 1; filled = LEFT_BAR_WIDTH - 1 }
  const nb = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' }
  const borders = { top: nb, bottom: nb, left: nb, right: nb }

  return new Table({
    width: { size: LEFT_BAR_WIDTH, type: WidthType.DXA },
    columnWidths: [filled, empty],
    layout: TableLayoutType.FIXED,
    rows: [new TableRow({
      children: [
        new TableCell({ width: { size: filled, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: filledColor }, borders, children: [new Paragraph({})] }),
        new TableCell({ width: { size: empty, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: emptyColor }, borders, children: [new Paragraph({})] }),
      ],
    })],
  })
}

const LEFT_CONTENT_WIDTH = 3358

function sectionTitle(text, color) {
  return new Paragraph({
    spacing: { before: 200, after: 60 },
    border: { bottom: { color: color.replace('#', ''), size: 4, style: BorderStyle.SINGLE } },
    children: [new TextRun({ text, bold: true, size: 18, color: color.replace('#', '') })],
  })
}

async function buildModern(cv, theme) {
  const { personalInfo, experiences, educations, skills, languages, photoUrl } = cv
  const pc = theme.primary.replace('#', '')

  const leftChildren = []
  if (photoUrl) {
    const ir = await photoToImageRun(photoUrl)
    leftChildren.push(
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 200 }, children: [ir] })
    )
  }
  leftChildren.push(M([new TextRun({ text: 'CONTACT', bold: true, size: 18, color: 'FFFFFF' })]))
  if (personalInfo.email) leftChildren.push(M([new TextRun({ text: personalInfo.email, size: 18, color: 'FFFFFF' })]))
  if (personalInfo.phone) leftChildren.push(M([new TextRun({ text: personalInfo.phone, size: 18, color: 'FFFFFF' })]))
  if (personalInfo.address) leftChildren.push(M([new TextRun({ text: personalInfo.address, size: 18, color: 'FFFFFF' })]))
  if (skills.some(s => s.name)) {
    leftChildren.push(new Paragraph({ spacing: { before: 200 }, children: [new TextRun({ text: 'COMPÉTENCES', bold: true, size: 18, color: 'FFFFFF' })] }))
    skills.filter(s => s.name).forEach(s => {
      leftChildren.push(M([new TextRun({ text: s.name, size: 18, color: 'FFFFFF' })]))
      leftChildren.push(new Paragraph({ spacing: { before: 40, after: 160 }, children: [] }))
      leftChildren.push(skillBar(s.level ?? 3, 'FFFFFF', pc))
    })
  }
  if (languages.some(l => l.name)) {
    leftChildren.push(new Paragraph({ spacing: { before: 200 }, children: [new TextRun({ text: 'LANGUES', bold: true, size: 18, color: 'FFFFFF' })] }))
    languages.filter(l => l.name).forEach(l => {
      leftChildren.push(new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: LEFT_CONTENT_WIDTH }],
        spacing: { after: 0, before: 0, line: 276 },
        children: [new TextRun({ text: `${l.name}\t${l.level}`, size: 18, color: 'FFFFFF' })],
      }))
    })
  }

  const rightChildren = []
  rightChildren.push(M([new TextRun({ text: personalInfo.fullName || 'Votre nom', bold: true, size: 32, color: pc })]))
  rightChildren.push(M([new TextRun({ text: personalInfo.title || '', size: 22, color: '444444' })]))
  if (personalInfo.summary) rightChildren.push(M([new TextRun({ text: personalInfo.summary, size: 20, italics: true, color: '444444' })]))
  if (experiences.some(e => e.role || e.company)) {
    rightChildren.push(sectionTitle('EXPÉRIENCE PROFESSIONNELLE', theme.primary))
    experiences.forEach(e => {
      rightChildren.push(M([new TextRun({ text: e.role || '', bold: true, size: 20 })]))
      rightChildren.push(M([new TextRun({ text: `${e.company || ''}${e.location ? ' · ' + e.location : ''}`, size: 18, italics: true, color: '666666' })]))
      rightChildren.push(M([new TextRun({ text: `${e.startDate || ''} — ${e.endDate || ''}`, size: 16, color: '999999' })]))
      if (e.description) rightChildren.push(M([new TextRun({ text: e.description, size: 18 })]))
    })
  }
  if (educations.some(e => e.degree || e.school)) {
    rightChildren.push(sectionTitle('FORMATION', theme.primary))
    educations.forEach(e => {
      rightChildren.push(M([new TextRun({ text: `${e.degree || ''}${e.school ? ', ' + e.school : ''}`, bold: true, size: 20 })]))
      rightChildren.push(M([new TextRun({ text: `${e.startDate || ''} — ${e.endDate || ''}`, size: 16, color: '999999' })]))
    })
  }

  const W1 = Math.round(USABLE_W * 0.34)
  const W2 = USABLE_W - W1

  const table = new Table({
    width: { size: USABLE_W, type: WidthType.DXA },
    columnWidths: [W1, W2],
    layout: TableLayoutType.FIXED,
    rows: [new TableRow({ height: { value: USABLE_H, rule: HeightRule.ATLEAST }, children: [
      new TableCell({ width: { size: W1, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: pc }, verticalAlign: 'top', children: leftChildren }),
      new TableCell({ width: { size: W2, type: WidthType.DXA }, verticalAlign: 'top', children: rightChildren }),
    ]})],
  })

  return new Document({
    sections: [{ properties: { page: { margin: { top: PAGE_MARGIN, bottom: PAGE_MARGIN, left: PAGE_MARGIN, right: PAGE_MARGIN } } }, children: [table] }],
  })
}

async function buildClassic(cv, theme) {
  const { personalInfo, experiences, educations, skills, languages, photoUrl } = cv
  const pc = theme.primary.replace('#', '')

  const children = []
  if (photoUrl) {
    const ir = await photoToImageRun(photoUrl, 120)
    children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 100, after: 100 }, children: [ir] }))
  }
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: (personalInfo.fullName || 'Votre nom').toUpperCase(), bold: true, size: 32, color: pc })] }))
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: personalInfo.title || '', size: 22, color: '444444' })] }))
  children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: [personalInfo.email, personalInfo.phone, personalInfo.address].filter(Boolean).join('  •  '), size: 18, color: '777777' })] }))
  children.push(new Paragraph({ border: { bottom: { color: pc, size: 8, style: BorderStyle.SINGLE } } }))
  if (personalInfo.summary) children.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 200 }, children: [new TextRun({ text: personalInfo.summary, size: 20, italics: true, color: '444444' })] }))

  const leftCol = []
  if (experiences.some(e => e.role || e.company)) {
    leftCol.push(M([new TextRun({ text: 'EXPÉRIENCE', bold: true, size: 20, color: pc })]))
    experiences.forEach(e => {
      leftCol.push(M([new TextRun({ text: `${e.role || ''}${e.company ? ' — ' + e.company : ''}`, bold: true, size: 20 })]))
      leftCol.push(M([new TextRun({ text: `${e.startDate || ''} - ${e.endDate || ''}`, size: 16, color: '999999' })]))
      if (e.description) leftCol.push(M([new TextRun({ text: e.description, size: 18 })]))
    })
  }
  if (educations.some(e => e.degree || e.school)) {
    leftCol.push(new Paragraph({ spacing: { before: 200 }, children: [new TextRun({ text: 'FORMATION', bold: true, size: 20, color: pc })] }))
    educations.forEach(e => {
      leftCol.push(M([new TextRun({ text: `${e.degree || ''}, ${e.school || ''}`, bold: true, size: 20 })]))
      leftCol.push(M([new TextRun({ text: `${e.startDate || ''} - ${e.endDate || ''}`, size: 16, color: '999999' })]))
    })
  }

  const rightCol = []
  if (skills.some(s => s.name)) {
    rightCol.push(M([new TextRun({ text: 'COMPÉTENCES', bold: true, size: 20, color: pc })]))
    skills.filter(s => s.name).forEach(s => {
      rightCol.push(M([new TextRun({ text: s.name, size: 18 })]))
      rightCol.push(new Paragraph({ spacing: { before: 40, after: 160 }, children: [] }))
      rightCol.push(skillBar(s.level ?? 3, pc, theme.secondary.replace('#', '')))
    })
  }
  if (languages.some(l => l.name)) {
    rightCol.push(new Paragraph({ spacing: { before: 200 }, children: [new TextRun({ text: 'LANGUES', bold: true, size: 20, color: pc })] }))
    languages.filter(l => l.name).forEach(l => {
      rightCol.push(new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: LEFT_CONTENT_WIDTH }],
        spacing: { after: 0, before: 0, line: 276 },
        children: [new TextRun({ text: `${l.name}\t${l.level}`, size: 18 })],
      }))
    })
  }

  if (leftCol.length || rightCol.length) {
    const W1 = Math.round(USABLE_W * 0.66)
    const W2 = USABLE_W - W1
    children.push(new Table({
      width: { size: USABLE_W, type: WidthType.DXA },
      columnWidths: [W1, W2],
      layout: TableLayoutType.FIXED,
      rows: [new TableRow({ height: { value: USABLE_H, rule: HeightRule.ATLEAST }, children: [
        new TableCell({ width: { size: W1, type: WidthType.DXA }, verticalAlign: 'top', children: leftCol }),
        new TableCell({ width: { size: W2, type: WidthType.DXA }, verticalAlign: 'top', children: rightCol }),
      ]})],
    }))
  }

  return new Document({
    sections: [{ properties: { page: { margin: { top: PAGE_MARGIN, bottom: PAGE_MARGIN, left: PAGE_MARGIN, right: PAGE_MARGIN } } }, children }],
  })
}

async function buildCreative(cv, theme) {
  const { personalInfo, experiences, educations, skills, languages, photoUrl } = cv
  const pc = theme.primary.replace('#', '')

  const headerChildren = []
  if (photoUrl) {
    const ir = await photoToImageRun(photoUrl)
    headerChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 100 }, children: [ir] }))
  }
  headerChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [new TextRun({ text: personalInfo.fullName || 'Votre nom', bold: true, size: 36, color: 'FFFFFF' })] }))
  headerChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new TextRun({ text: personalInfo.title || '', size: 22, color: 'FFFFFF' })] }))
  headerChildren.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: [personalInfo.email, personalInfo.phone, personalInfo.address].filter(Boolean).join('  •  '), size: 18, color: 'FFFFFF' })] }))

  const children = []
  children.push(new Table({
    width: { size: USABLE_W, type: WidthType.DXA },
    columnWidths: [USABLE_W],
    layout: TableLayoutType.FIXED,
    rows: [new TableRow({ children: [
      new TableCell({ width: { size: USABLE_W, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: pc }, verticalAlign: 'top', children: headerChildren }),
    ]})],
  }))

  if (personalInfo.summary) {
    children.push(new Paragraph({ spacing: { before: 200, after: 200 }, shading: { type: ShadingType.CLEAR, fill: theme.secondary.replace('#', '') }, children: [new TextRun({ text: personalInfo.summary, size: 20, italics: true, color: '444444' })] }))
  }

  const leftCol = []
  if (experiences.some(e => e.role || e.company)) {
    leftCol.push(M([new TextRun({ text: 'EXPÉRIENCE', bold: true, size: 20, color: pc })]))
    experiences.forEach(e => {
      leftCol.push(M([new TextRun({ text: e.role || '', bold: true, size: 20 })]))
      leftCol.push(M([new TextRun({ text: `${e.company || ''} · ${e.startDate || ''} - ${e.endDate || ''}`, size: 16, color: '999999' })]))
      if (e.description) leftCol.push(M([new TextRun({ text: e.description, size: 18 })]))
    })
  }
  if (educations.some(e => e.degree || e.school)) {
    leftCol.push(new Paragraph({ spacing: { before: 200 }, children: [new TextRun({ text: 'FORMATION', bold: true, size: 20, color: pc })] }))
    educations.forEach(e => {
      leftCol.push(M([new TextRun({ text: e.degree || '', bold: true, size: 20 })]))
      leftCol.push(M([new TextRun({ text: `${e.school || ''} · ${e.startDate || ''} - ${e.endDate || ''}`, size: 16, color: '999999' })]))
    })
  }

  const rightCol = []
  if (skills.some(s => s.name)) {
    rightCol.push(M([new TextRun({ text: 'COMPÉTENCES', bold: true, size: 20, color: pc })]))
    skills.filter(s => s.name).forEach(s => {
      rightCol.push(M([new TextRun({ text: s.name, size: 18 })]))
      rightCol.push(new Paragraph({ spacing: { before: 40, after: 160 }, children: [] }))
      rightCol.push(skillBar(s.level ?? 3, pc, theme.secondary.replace('#', '')))
    })
  }
  if (languages.some(l => l.name)) {
    rightCol.push(new Paragraph({ spacing: { before: 200 }, children: [new TextRun({ text: 'LANGUES', bold: true, size: 20, color: pc })] }))
    languages.filter(l => l.name).forEach(l => {
      rightCol.push(new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: LEFT_CONTENT_WIDTH }],
        spacing: { after: 0, before: 0, line: 276 },
        children: [new TextRun({ text: `${l.name}\t${l.level}`, size: 18 })],
      }))
    })
  }

  if (leftCol.length || rightCol.length) {
    const W1 = Math.round(USABLE_W * 0.5)
    const W2 = USABLE_W - W1
    children.push(new Table({
      width: { size: USABLE_W, type: WidthType.DXA },
      columnWidths: [W1, W2],
      layout: TableLayoutType.FIXED,
      rows: [new TableRow({ height: { value: USABLE_H, rule: HeightRule.ATLEAST }, children: [
        new TableCell({ width: { size: W1, type: WidthType.DXA }, verticalAlign: 'top', children: leftCol }),
        new TableCell({ width: { size: W2, type: WidthType.DXA }, verticalAlign: 'top', children: rightCol }),
      ]})],
    }))
  }

  return new Document({
    sections: [{ properties: { page: { margin: { top: PAGE_MARGIN, bottom: PAGE_MARGIN, left: PAGE_MARGIN, right: PAGE_MARGIN } } }, children }],
  })
}

export async function exportCvToWord(cv, filename = 'cv.docx') {
  const theme = THEMES.find(t => t.id === cv.themeId) || THEMES[0]
  const builders = { modern: buildModern, classic: buildClassic, creative: buildCreative }
  const builder = builders[cv.templateId] || buildModern
  const doc = await builder(cv, theme)
  const blob = await Packer.toBlob(doc)
  saveAs(blob, filename)
}
