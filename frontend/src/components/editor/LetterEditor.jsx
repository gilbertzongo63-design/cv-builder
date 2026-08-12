import { useAppStore } from '../../store/useAppStore'
import { TextField, TextAreaField, SectionCard } from './FormFields'
import ThemeAndTemplatePicker from './ThemeAndTemplatePicker'

export default function LetterEditor() {
  const { letter, updateLetterField, setLetterTemplate, setLetterTheme } = useAppStore()

  return (
    <div className="space-y-4">
      <SectionCard title="Mise en forme">
        <ThemeAndTemplatePicker
          templateId={letter.templateId}
          themeId={letter.themeId}
          onTemplateChange={setLetterTemplate}
          onThemeChange={setLetterTheme}
        />
      </SectionCard>

      <SectionCard title="Destinataire">
        <TextField label="Entreprise" value={letter.company} onChange={(v) => updateLetterField('company', v)} />
        <TextField label="Destinataire" value={letter.recipient} onChange={(v) => updateLetterField('recipient', v)} />
        <TextField label="Objet" value={letter.subject} onChange={(v) => updateLetterField('subject', v)} />
      </SectionCard>

      <SectionCard title="Contenu">
        <TextAreaField
          label="Corps de la lettre"
          value={letter.content}
          onChange={(v) => updateLetterField('content', v)}
          rows={14}
        />
      </SectionCard>
    </div>
  )
}
