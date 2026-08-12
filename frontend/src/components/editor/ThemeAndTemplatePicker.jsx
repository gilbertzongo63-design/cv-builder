import { THEMES, TEMPLATES } from '../../data/defaultData'
import { Check } from 'lucide-react'

export default function ThemeAndTemplatePicker({ templateId, themeId, onTemplateChange, onThemeChange }) {
  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Modèle</h4>
        <div className="grid grid-cols-3 gap-2">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => onTemplateChange(t.id)}
              className={`text-left p-2 rounded-lg border-2 text-xs transition ${
                templateId === t.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
              }`}
              title={t.description}
            >
              <div className="font-medium flex items-center gap-1">
                {t.name}
                {templateId === t.id && <Check size={12} className="text-indigo-600" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Couleur</h4>
        <div className="flex flex-wrap gap-2">
          {THEMES.map((t) => (
            <button
              key={t.id}
              onClick={() => onThemeChange(t.id)}
              className="w-8 h-8 rounded-full flex items-center justify-center ring-offset-2 transition"
              style={{ backgroundColor: t.primary, boxShadow: themeId === t.id ? `0 0 0 2px ${t.primary}` : 'none' }}
              title={t.name}
            >
              {themeId === t.id && <Check size={14} className="text-white" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
