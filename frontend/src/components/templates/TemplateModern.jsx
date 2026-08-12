export default function TemplateModern({ cv, theme }) {
  const { personalInfo, experiences, educations, skills, languages, hasPhoto, photoUrl } = cv

  return (
    <div className="flex w-full h-full text-[13px]" style={{ color: theme.text }}>
      {/* Colonne latérale */}
      <div className="w-[34%] p-6 flex flex-col gap-6" style={{ backgroundColor: theme.primary, color: 'white' }}>
        {hasPhoto && (
          <div className="flex justify-center">
            {photoUrl ? (
              <img src={photoUrl} alt="profil" className="w-24 h-24 rounded-full object-cover border-4 border-white/40" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-white/20 border-4 border-white/40 flex items-center justify-center text-xs text-center px-2">
                Photo
              </div>
            )}
          </div>
        )}

        <div>
          <h3 className="uppercase text-xs tracking-wider font-semibold mb-2 opacity-90">Contact</h3>
          <ul className="space-y-1 text-[12px] leading-snug break-words">
            {personalInfo.email && <li>{personalInfo.email}</li>}
            {personalInfo.phone && <li>{personalInfo.phone}</li>}
            {personalInfo.address && <li>{personalInfo.address}</li>}
          </ul>
        </div>

        {skills.some((s) => s.name) && (
          <div>
            <h3 className="uppercase text-xs tracking-wider font-semibold mb-2 opacity-90">Compétences</h3>
            <ul className="space-y-2">
              {skills.filter((s) => s.name).map((s) => (
                <li key={s.id}>
                  <div className="text-[12px] mb-1">{s.name}</div>
                  <div className="w-full h-1.5 bg-white/25 rounded-full">
                    <div className="h-1.5 rounded-full bg-white" style={{ width: `${(s.level / 5) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {languages.some((l) => l.name) && (
          <div>
            <h3 className="uppercase text-xs tracking-wider font-semibold mb-2 opacity-90">Langues</h3>
            <ul className="space-y-1 text-[12px]">
              {languages.filter((l) => l.name).map((l) => (
                <li key={l.id} className="flex justify-between">
                  <span>{l.name}</span>
                  <span className="opacity-80">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Colonne principale */}
      <div className="w-[66%] p-7">
        <h1 className="text-2xl font-bold" style={{ color: theme.primary }}>
          {personalInfo.fullName || 'Votre nom'}
        </h1>
        <p className="text-sm font-medium mb-4 opacity-80">{personalInfo.title}</p>

        {personalInfo.summary && (
          <p className="text-[12.5px] leading-relaxed mb-5 opacity-90">{personalInfo.summary}</p>
        )}

        {experiences.some((e) => e.role || e.company) && (
          <div className="mb-5">
            <h3 className="uppercase text-xs tracking-wider font-bold mb-2 pb-1 border-b-2" style={{ borderColor: theme.primary, color: theme.primary }}>
              Expérience professionnelle
            </h3>
            <div className="space-y-3">
              {experiences.map((e) => (
                <div key={e.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold">{e.role}</span>
                    <span className="text-[11px] opacity-70">{e.startDate} — {e.endDate}</span>
                  </div>
                  <div className="text-[12px] italic opacity-80">{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                  {e.description && <p className="text-[12px] mt-1 opacity-90">{e.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {educations.some((e) => e.degree || e.school) && (
          <div>
            <h3 className="uppercase text-xs tracking-wider font-bold mb-2 pb-1 border-b-2" style={{ borderColor: theme.primary, color: theme.primary }}>
              Formation
            </h3>
            <div className="space-y-3">
              {educations.map((e) => (
                <div key={e.id}>
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold">{e.degree}</span>
                    <span className="text-[11px] opacity-70">{e.startDate} — {e.endDate}</span>
                  </div>
                  <div className="text-[12px] italic opacity-80">{e.school}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
