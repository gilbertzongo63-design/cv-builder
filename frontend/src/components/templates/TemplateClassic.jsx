export default function TemplateClassic({ cv, theme }) {
  const { personalInfo, experiences, educations, skills, languages, hasPhoto, photoUrl } = cv

  return (
    <div className="w-full h-full p-8 text-[13px]" style={{ color: theme.text }}>
      <div className="flex items-center gap-5 pb-4 mb-5 border-b-4" style={{ borderColor: theme.primary }}>
        {hasPhoto && (
          photoUrl ? (
            <img src={photoUrl} alt="profil" className="w-20 h-20 rounded object-cover" />
          ) : (
            <div className="w-20 h-20 rounded bg-gray-200 flex items-center justify-center text-[11px] text-gray-500">Photo</div>
          )
        )}
        <div className="flex-1 text-center">
          <h1 className="text-2xl font-bold tracking-wide" style={{ color: theme.primary }}>
            {(personalInfo.fullName || 'Votre nom').toUpperCase()}
          </h1>
          <p className="text-sm opacity-80">{personalInfo.title}</p>
          <p className="text-[11px] mt-1 opacity-70">
            {[personalInfo.email, personalInfo.phone, personalInfo.address].filter(Boolean).join('  •  ')}
          </p>
        </div>
      </div>

      {personalInfo.summary && (
        <p className="text-[12.5px] leading-relaxed mb-5 text-center italic opacity-90">{personalInfo.summary}</p>
      )}

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-5">
          {experiences.some((e) => e.role || e.company) && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: theme.primary }}>Expérience</h3>
              <div className="space-y-3">
                {experiences.map((e) => (
                  <div key={e.id}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold">{e.role} {e.company && `— ${e.company}`}</span>
                      <span className="text-[11px] opacity-70">{e.startDate} - {e.endDate}</span>
                    </div>
                    {e.description && <p className="text-[12px] mt-0.5 opacity-90">{e.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {educations.some((e) => e.degree || e.school) && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: theme.primary }}>Formation</h3>
              <div className="space-y-3">
                {educations.map((e) => (
                  <div key={e.id}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold">{e.degree}, {e.school}</span>
                      <span className="text-[11px] opacity-70">{e.startDate} - {e.endDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          {skills.some((s) => s.name) && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: theme.primary }}>Compétences</h3>
              <ul className="list-disc list-inside space-y-1 text-[12px]">
                {skills.filter((s) => s.name).map((s) => <li key={s.id}>{s.name}</li>)}
              </ul>
            </div>
          )}
          {languages.some((l) => l.name) && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: theme.primary }}>Langues</h3>
              <ul className="space-y-1 text-[12px]">
                {languages.filter((l) => l.name).map((l) => (
                  <li key={l.id}>{l.name} — <span className="opacity-70">{l.level}</span></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
