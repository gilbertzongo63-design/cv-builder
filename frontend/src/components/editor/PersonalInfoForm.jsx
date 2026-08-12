import { useAppStore } from '../../store/useAppStore'
import { TextField, TextAreaField, SectionCard } from './FormFields'

export default function PersonalInfoForm() {
  const { cv, updatePersonalInfo } = useAppStore()
  const p = cv.personalInfo

  return (
    <SectionCard title="Informations personnelles">
      <div className="grid grid-cols-2 gap-3">
        <TextField label="Nom complet" value={p.fullName} onChange={(v) => updatePersonalInfo('fullName', v)} />
        <TextField label="Titre / Poste visé" value={p.title} onChange={(v) => updatePersonalInfo('title', v)} />
        <TextField label="Email" type="email" value={p.email} onChange={(v) => updatePersonalInfo('email', v)} />
        <TextField label="Téléphone" value={p.phone} onChange={(v) => updatePersonalInfo('phone', v)} />
        <div className="col-span-2">
          <TextField label="Adresse / Ville" value={p.address} onChange={(v) => updatePersonalInfo('address', v)} />
        </div>
      </div>
      <TextAreaField
        label="Résumé / Profil"
        value={p.summary}
        onChange={(v) => updatePersonalInfo('summary', v)}
        placeholder="Quelques lignes pour vous présenter..."
        rows={3}
      />
    </SectionCard>
  )
}
