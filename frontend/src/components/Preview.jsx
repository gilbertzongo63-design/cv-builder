import { forwardRef } from 'react'
import { THEMES } from '../data/defaultData'
import TemplateModern from './templates/TemplateModern'
import TemplateClassic from './templates/TemplateClassic'
import TemplateCreative from './templates/TemplateCreative'
import LetterTemplate from './templates/LetterTemplate'

const TEMPLATE_MAP = {
  modern: TemplateModern,
  classic: TemplateClassic,
  creative: TemplateCreative,
}

const Preview = forwardRef(function Preview({ doc, cv, letter }, ref) {
  const source = doc === 'cv' ? cv : letter
  const theme = THEMES.find((t) => t.id === source.themeId) || THEMES[0]

  return (
    <div className="flex justify-center bg-gray-200 p-4 md:p-8 overflow-auto h-full">
      <div
        ref={ref}
        id="cv-print-area"
        className="bg-white shadow-xl origin-top"
        style={{ width: '210mm', minHeight: '297mm' }}
      >
        {doc === 'cv' ? (
          (() => {
            const Template = TEMPLATE_MAP[cv.templateId] || TemplateModern
            return <Template cv={cv} theme={theme} />
          })()
        ) : (
          <LetterTemplate letter={letter} cv={cv} theme={theme} />
        )}
      </div>
    </div>
  )
})

export default Preview
