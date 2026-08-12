import { useAppStore } from '../../store/useAppStore'
import { TextField, TextAreaField, SectionCard } from './FormFields'
import { Trash2 } from 'lucide-react'

export default function ExperienceForm() {
  const { cv, addExperience, updateExperience, removeExperience } = useAppStore()

  return (
    <SectionCard title="Expérience professionnelle" onAdd={addExperience} addLabel="Ajouter une expérience">
      {cv.experiences.map((e) => (
        <div key={e.id} className="border border-gray-100 rounded-lg p-3 relative bg-gray-50">
          <button
            onClick={() => removeExperience(e.id)}
            className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
          >
            <Trash2 size={14} />
          </button>
          <div className="grid grid-cols-2 gap-3 pr-6">
            <TextField label="Poste" value={e.role} onChange={(v) => updateExperience(e.id, 'role', v)} />
            <TextField label="Entreprise" value={e.company} onChange={(v) => updateExperience(e.id, 'company', v)} />
            <TextField label="Lieu" value={e.location} onChange={(v) => updateExperience(e.id, 'location', v)} />
            <div className="grid grid-cols-2 gap-2">
              <TextField label="Début" value={e.startDate} onChange={(v) => updateExperience(e.id, 'startDate', v)} />
              <TextField label="Fin" value={e.endDate} onChange={(v) => updateExperience(e.id, 'endDate', v)} />
            </div>
          </div>
          <TextAreaField
            label="Description"
            value={e.description}
            onChange={(v) => updateExperience(e.id, 'description', v)}
            rows={2}
          />
        </div>
      ))}
      {cv.experiences.length === 0 && <p className="text-sm text-gray-400">Aucune expérience ajoutée.</p>}
    </SectionCard>
  )
}
