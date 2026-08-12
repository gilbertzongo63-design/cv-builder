import { useAppStore } from '../../store/useAppStore'
import { SectionCard } from './FormFields'
import { Trash2 } from 'lucide-react'

export default function SkillsForm() {
  const { cv, addSkill, updateSkill, removeSkill } = useAppStore()

  return (
    <SectionCard title="Compétences" onAdd={addSkill} addLabel="Ajouter une compétence">
      {cv.skills.map((s) => (
        <div key={s.id} className="flex items-center gap-3">
          <input
            type="text"
            value={s.name}
            onChange={(e) => updateSkill(s.id, 'name', e.target.value)}
            placeholder="Ex: Gestion de projet"
            className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="range"
            min="1"
            max="5"
            value={s.level}
            onChange={(e) => updateSkill(s.id, 'level', Number(e.target.value))}
            className="w-20"
          />
          <button onClick={() => removeSkill(s.id)} className="text-gray-400 hover:text-red-500">
            <Trash2 size={14} />
          </button>
        </div>
      ))}
      {cv.skills.length === 0 && <p className="text-sm text-gray-400">Aucune compétence ajoutée.</p>}
    </SectionCard>
  )
}
