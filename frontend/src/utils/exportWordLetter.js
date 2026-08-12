import { Document, Packer, Paragraph, TextRun, AlignmentType } from 'docx'
import { saveAs } from 'file-saver'
import { THEMES } from '../data/defaultData'

export async function exportLetterToWord(letter, cv, filename = 'lettre-de-motivation.docx') {
  const theme = THEMES.find(t => t.id === letter.themeId) || THEMES[0]
  const pc = theme.primary.replace('#', '')

  const children = [
    new Paragraph({ children: [new TextRun({ text: cv.personalInfo.fullName || '', bold: true, size: 24, color: pc })] }),
    new Paragraph({ children: [new TextRun({ text: cv.personalInfo.email || '', size: 20 })] }),
    new Paragraph({ children: [new TextRun({ text: cv.personalInfo.phone || '', size: 20 })] }),
    new Paragraph({ text: '' }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: letter.company || '', size: 20 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: letter.recipient || '', size: 20 })],
    }),
    new Paragraph({ text: '' }),
    new Paragraph({ children: [new TextRun({ text: letter.subject || '', bold: true, size: 24, color: pc })] }),
    new Paragraph({ text: '' }),
  ]

  letter.content.split('\n').forEach((line) => {
    children.push(new Paragraph({ children: [new TextRun({ text: line, size: 22 })] }))
  })

  const doc = new Document({ sections: [{ children }] })
  const blob = await Packer.toBlob(doc)
  saveAs(blob, filename)
}
