export const THEMES = [
  { id: 'blue', name: 'Bleu', primary: '#2563eb', secondary: '#eff6ff', text: '#1e293b' },
  { id: 'green', name: 'Vert', primary: '#16a34a', secondary: '#f0fdf4', text: '#1e293b' },
  { id: 'purple', name: 'Violet', primary: '#7c3aed', secondary: '#f5f3ff', text: '#1e293b' },
  { id: 'red', name: 'Rouge', primary: '#dc2626', secondary: '#fef2f2', text: '#1e293b' },
  { id: 'orange', name: 'Orange', primary: '#ea580c', secondary: '#fff7ed', text: '#1e293b' },
  { id: 'dark', name: 'Noir', primary: '#18181b', secondary: '#f4f4f5', text: '#18181b' },
]

export const TEMPLATES = [
  { id: 'modern', name: 'Moderne', description: 'Bandeau latéral coloré, mise en page en colonnes' },
  { id: 'classic', name: 'Classique', description: 'Structure sobre et centrée, idéale pour tout secteur' },
  { id: 'creative', name: 'Créatif', description: 'En-tête coloré, sections aérées, style dynamique' },
]

export const emptyExperience = () => ({
  id: crypto.randomUUID(),
  role: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  description: '',
})

export const emptyEducation = () => ({
  id: crypto.randomUUID(),
  degree: '',
  school: '',
  startDate: '',
  endDate: '',
  description: '',
})

export const emptySkill = () => ({ id: crypto.randomUUID(), name: '', level: 3 })
export const emptyLanguage = () => ({ id: crypto.randomUUID(), name: '', level: 'Intermédiaire' })

export const defaultCV = {
  templateId: 'modern',
  themeId: 'blue',
  hasPhoto: false,
  photoUrl: null,
  personalInfo: {
    fullName: 'Awa Compaoré',
    title: 'Développeuse Web Junior',
    email: 'awa.compaore@example.com',
    phone: '+226 70 00 00 00',
    address: 'Ouagadougou, Burkina Faso',
    summary:
      "Passionnée par le développement web, je conçois des interfaces claires et accessibles. À la recherche d'un poste où allier rigueur technique et sens du détail.",
  },
  experiences: [
    {
      id: crypto.randomUUID(),
      role: 'Développeuse Front-End (stage)',
      company: 'Digital Faso',
      location: 'Ouagadougou',
      startDate: '2024',
      endDate: 'Présent',
      description: 'Développement de composants React et intégration de maquettes Figma.',
    },
  ],
  educations: [
    {
      id: crypto.randomUUID(),
      degree: 'Licence en Informatique',
      school: 'Université Joseph KI-ZERBO',
      startDate: '2021',
      endDate: '2024',
      description: '',
    },
  ],
  skills: [
    { id: crypto.randomUUID(), name: 'JavaScript / React', level: 4 },
    { id: crypto.randomUUID(), name: 'HTML / CSS', level: 5 },
  ],
  languages: [{ id: crypto.randomUUID(), name: 'Français', level: 'Natif' }],
}

export const defaultCoverLetter = {
  templateId: 'modern',
  themeId: 'blue',
  recipient: "À l'attention du Responsable Recrutement",
  company: "Nom de l'entreprise",
  subject: 'Candidature au poste de ...',
  content: `Madame, Monsieur,

Je vous adresse ma candidature pour le poste de [intitulé du poste] au sein de [entreprise]. Fort(e) de mon expérience et de ma motivation, je suis convaincu(e) de pouvoir apporter une réelle valeur ajoutée à votre équipe.

[Développez ici vos motivations et vos compétences clés]

Je reste à votre disposition pour un entretien et vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.`,
}
