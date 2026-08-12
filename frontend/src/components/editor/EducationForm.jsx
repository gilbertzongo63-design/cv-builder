import { useAppStore } from '../../store/useAppStore'
import { TextField, SectionCard } from './FormFields'
import { Trash2 } from 'lucide-react'

export default function EducationForm() {
  const { cv, addEducation, updateEducation, removeEducation } = useAppStore()

  return (
    <SectionCard title="Formation" onAdd={addEducation} addLabel="Ajouter une formation">
      {cv.educations.map((e) => (
        <div key={e.id} className="border border-gray-100 rounded-lg p-3 relative bg-gray-50">
          <button
            onClick={() => removeEducation(e.id)}
            className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
          >
            <Trash2 size={14} />
          </button>
          <div className="grid grid-cols-2 gap-3 pr-6">
            <TextField label="Diplôme" value={e.degree} onChange={(v) => updateEducation(e.id, 'degree', v)} />
            <TextField label="Établissement" value={e.school} onChange={(v) => updateEducation(e.id, 'school', v)} />
            <div className="grid grid-cols-2 gap-2 col-span-2">
              <TextField label="Début" value={e.startDate} onChange={(v) => updateEducation(e.id, 'startDate', v)} />
              <TextField label="Fin" value={e.endDate} onChange={(v) => updateEducation(e.id, 'endDate', v)} />
            </div>
          </div>
        </div>
      ))}
      {cv.educations.length === 0 && <p className="text-sm text-gray-400">Aucune formation ajoutée.</p>}
    </SectionCard>
  )
}
