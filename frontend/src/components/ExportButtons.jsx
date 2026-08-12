import { useState } from 'react'
import { exportNodeToPdf } from '../utils/exportPdf'
import { exportCvToWord } from '../utils/exportWordCv'
import { exportLetterToWord } from '../utils/exportWordLetter'
import { FileDown, FileText } from 'lucide-react'

export default function ExportButtons({ doc, previewRef, cv, letter }) {
  const [loading, setLoading] = useState(false)

  const handlePdf = async () => {
    setLoading(true)
    try {
      const filename = doc === 'cv' ? 'cv.pdf' : 'lettre-de-motivation.pdf'
      await exportNodeToPdf(previewRef.current, filename)
    } finally {
      setLoading(false)
    }
  }

  const handleWord = async () => {
    setLoading(true)
    try {
      if (doc === 'cv') await exportCvToWord(cv)
      else await exportLetterToWord(letter, cv)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={handlePdf}
        disabled={loading}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 disabled:opacity-50"
      >
        <FileDown size={15} /> PDF
      </button>
      <button
        onClick={handleWord}
        disabled={loading}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
      >
        <FileText size={15} /> Word
      </button>
    </div>
  )
}
