import { useAppStore } from '../../store/useAppStore'
import { SectionCard } from './FormFields'
import { Trash2 } from 'lucide-react'

const LEVELS = ['Notions', 'Intermédiaire', 'Courant', 'Natif']

export default function LanguagesForm() {
  const { cv, addLanguage, updateLanguage, removeLanguage } = useAppStore()

  return (
    <SectionCard title="Langues" onAdd={addLanguage} addLabel="Ajouter une langue">
      {cv.languages.map((l) => (
        <div key={l.id} className="flex items-center gap-3">
          <input
            type="text"
            value={l.name}
            onChange={(e) => updateLanguage(l.id, 'name', e.target.value)}
            placeholder="Ex: Anglais"
            className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <select
            value={l.level}
            onChange={(e) => updateLanguage(l.id, 'level', e.target.value)}
            className="rounded-md border border-gray-300 px-2 py-1.5 text-sm"
          >
            {LEVELS.map((lv) => (
              <option key={lv} value={lv}>{lv}</option>
            ))}
          </select>
          <button onClick={() => removeLanguage(l.id)} className="text-gray-400 hover:text-red-500">
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      {cv.languages.length === 0 && <p className="text-sm text-gray-400">Aucune langue ajoutée.</p>}
    </SectionCard>
  )
}
