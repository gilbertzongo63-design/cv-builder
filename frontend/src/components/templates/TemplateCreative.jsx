export default function TemplateCreative({ cv, theme }) {
  const { personalInfo, experiences, educations, skills, languages, hasPhoto, photoUrl } = cv

  return (
    <div className="w-full h-full text-[13px]" style={{ color: theme.text }}>
      <div
        className="p-7 flex items-center gap-5"
        style={{ background: `linear-gradient(135deg, ${theme.primary}, ${theme.primary}cc)`, color: 'white' }}
      >
        {hasPhoto && (
          photoUrl ? (
            <img src={photoUrl} alt="profil" className="w-24 h-24 rounded-2xl object-cover border-2 border-white/50" />
          ) : (
            <div className="w-24 h-24 rounded-2xl bg-white/20 border-2 border-white/50 flex items-center justify-center text-[11px]">Photo</div>
          )
        )}
        <div>
          <h1 className="text-2xl font-extrabold">{personalInfo.fullName || 'Votre nom'}</h1>
          <p className="text-sm opacity-90">{personalInfo.title}</p>
          <p className="text-[11px] mt-2 opacity-85">
            {[personalInfo.email, personalInfo.phone, personalInfo.address].filter(Boolean).join('  •  ')}
          </p>
        </div>
      </div>

      <div className="p-7">
        {personalInfo.summary && (
          <p className="text-[12.5px] leading-relaxed mb-5 p-3 rounded-lg" style={{ backgroundColor: theme.secondary }}>
            {personalInfo.summary}
          </p>
        )}

        <div className="grid grid-cols-2 gap-6">
          <div>
            {experiences.some((e) => e.role || e.company) && (
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-wider mb-2 inline-block px-2 py-1 rounded" style={{ backgroundColor: theme.secondary, color: theme.primary }}>
                  Expérience
                </h3>
                <div className="space-y-3 mt-2">
                  {experiences.map((e) => (
                    <div key={e.id} className="pl-3 border-l-2" style={{ borderColor: theme.primary }}>
                      <div className="font-semibold">{e.role}</div>
                      <div className="text-[12px] opacity-75">{e.company} · {e.startDate} - {e.endDate}</div>
                      {e.description && <p className="text-[12px] mt-0.5 opacity-90">{e.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {educations.some((e) => e.degree || e.school) && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider mb-2 inline-block px-2 py-1 rounded" style={{ backgroundColor: theme.secondary, color: theme.primary }}>
                  Formation
                </h3>
                <div className="space-y-3 mt-2">
                  {educations.map((e) => (
                    <div key={e.id} className="pl-3 border-l-2" style={{ borderColor: theme.primary }}>
                      <div className="font-semibold">{e.degree}</div>
                      <div className="text-[12px] opacity-75">{e.school} · {e.startDate} - {e.endDate}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            {skills.some((s) => s.name) && (
              <div className="mb-5">
                <h3 className="text-xs font-bold uppercase tracking-wider mb-2 inline-block px-2 py-1 rounded" style={{ backgroundColor: theme.secondary, color: theme.primary }}>
                  Compétences
                </h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {skills.filter((s) => s.name).map((s) => (
                    <span key={s.id} className="text-[11px] px-2 py-1 rounded-full" style={{ backgroundColor: theme.secondary, color: theme.primary }}>
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {languages.some((l) => l.name) && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider mb-2 inline-block px-2 py-1 rounded" style={{ backgroundColor: theme.secondary, color: theme.primary }}>
                  Langues
                </h3>
                <ul className="space-y-1 text-[12px] mt-2">
                  {languages.filter((l) => l.name).map((l) => (
                    <li key={l.id}>{l.name} — <span className="opacity-70">{l.level}</span></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
