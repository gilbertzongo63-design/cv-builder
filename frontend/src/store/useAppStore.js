import { create } from 'zustand'
import { defaultCV, defaultCoverLetter, emptyExperience, emptyEducation, emptySkill, emptyLanguage } from '../data/defaultData'
import { fetchCVs, createCV, saveCV, deleteCV } from '../api/cv.api'

let saveTimer = null

function debouncedSave(get) {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    const { cvId, cv, saving } = get()
    if (saving || !cvId) return
    get().persistToBackend()
  }, 1500)
}

export const useAppStore = create((set, get) => ({
  cvId: null,
  loading: false,
  saving: false,
  loaded: false,
  activeDoc: 'cv',
  mobileView: 'edit',
  cv: structuredClone(defaultCV),
  letter: structuredClone(defaultCoverLetter),

  setActiveDoc: (doc) => set({ activeDoc: doc }),
  setMobileView: (view) => set({ mobileView: view }),

  // --- Backend persistence ---
  loadLatestCV: async () => {
    set({ loading: true })
    try {
      const list = await fetchCVs()
      if (list.length > 0) {
        const latest = list[0]
        const { id, title, templateId, themeId, hasPhoto, photoUrl, data } = latest
        set({
          cvId: id,
          cv: {
            templateId: templateId || 'modern',
            themeId: themeId || 'blue',
            hasPhoto: hasPhoto || false,
            photoUrl: photoUrl || null,
            personalInfo: data.personalInfo || defaultCV.personalInfo,
            experiences: data.experiences || [],
            educations: data.educations || [],
            skills: data.skills || [],
            languages: data.languages || [],
          },
          loaded: true,
          loading: false,
        })
      } else {
        set({ loaded: true, loading: false })
      }
    } catch {
      set({ loaded: true, loading: false })
    }
  },

  persistToBackend: async () => {
    const { cvId, cv } = get()
    set({ saving: true })
    try {
      const payload = {
        title: cv.personalInfo?.title || 'Mon CV',
        templateId: cv.templateId,
        themeId: cv.themeId,
        hasPhoto: cv.hasPhoto,
        photoUrl: cv.photoUrl,
        data: {
          personalInfo: cv.personalInfo,
          experiences: cv.experiences,
          educations: cv.educations,
          skills: cv.skills,
          languages: cv.languages,
        },
      }
      if (cvId) {
        await saveCV(cvId, payload)
      } else {
        const created = await createCV(payload)
        set({ cvId: created.id })
      }
    } catch {
    } finally {
      set({ saving: false })
    }
  },

  // --- CV: template & theme ---
  setTemplate: (templateId) => {
    set((s) => ({ cv: { ...s.cv, templateId } }))
    debouncedSave(get)
  },
  setTheme: (themeId) => {
    set((s) => ({ cv: { ...s.cv, themeId } }))
    debouncedSave(get)
  },

  // --- CV: photo ---
  setHasPhoto: (hasPhoto) => {
    set((s) => ({ cv: { ...s.cv, hasPhoto, photoUrl: hasPhoto ? s.cv.photoUrl : null } }))
    debouncedSave(get)
  },
  setPhotoUrl: (photoUrl) => {
    set((s) => ({ cv: { ...s.cv, photoUrl } }))
    debouncedSave(get)
  },

  // --- CV: personal info ---
  updatePersonalInfo: (field, value) => {
    set((s) => ({ cv: { ...s.cv, personalInfo: { ...s.cv.personalInfo, [field]: value } } }))
    debouncedSave(get)
  },

  // --- CV: experiences ---
  addExperience: () => {
    set((s) => ({ cv: { ...s.cv, experiences: [...s.cv.experiences, emptyExperience()] } }))
    debouncedSave(get)
  },
  updateExperience: (id, field, value) => {
    set((s) => ({
      cv: { ...s.cv, experiences: s.cv.experiences.map((e) => (e.id === id ? { ...e, [field]: value } : e)) },
    }))
    debouncedSave(get)
  },
  removeExperience: (id) => {
    set((s) => ({ cv: { ...s.cv, experiences: s.cv.experiences.filter((e) => e.id !== id) } }))
    debouncedSave(get)
  },

  // --- CV: education ---
  addEducation: () => {
    set((s) => ({ cv: { ...s.cv, educations: [...s.cv.educations, emptyEducation()] } }))
    debouncedSave(get)
  },
  updateEducation: (id, field, value) => {
    set((s) => ({
      cv: { ...s.cv, educations: s.cv.educations.map((e) => (e.id === id ? { ...e, [field]: value } : e)) },
    }))
    debouncedSave(get)
  },
  removeEducation: (id) => {
    set((s) => ({ cv: { ...s.cv, educations: s.cv.educations.filter((e) => e.id !== id) } }))
    debouncedSave(get)
  },

  // --- CV: skills ---
  addSkill: () => {
    set((s) => ({ cv: { ...s.cv, skills: [...s.cv.skills, emptySkill()] } }))
    debouncedSave(get)
  },
  updateSkill: (id, field, value) => {
    set((s) => ({ cv: { ...s.cv, skills: s.cv.skills.map((sk) => (sk.id === id ? { ...sk, [field]: value } : sk)) } }))
    debouncedSave(get)
  },
  removeSkill: (id) => {
    set((s) => ({ cv: { ...s.cv, skills: s.cv.skills.filter((sk) => sk.id !== id) } }))
    debouncedSave(get)
  },

  // --- CV: languages ---
  addLanguage: () => {
    set((s) => ({ cv: { ...s.cv, languages: [...s.cv.languages, emptyLanguage()] } }))
    debouncedSave(get)
  },
  updateLanguage: (id, field, value) => {
    set((s) => ({
      cv: { ...s.cv, languages: s.cv.languages.map((l) => (l.id === id ? { ...l, [field]: value } : l)) },
    }))
    debouncedSave(get)
  },
  removeLanguage: (id) => {
    set((s) => ({ cv: { ...s.cv, languages: s.cv.languages.filter((l) => l.id !== id) } }))
    debouncedSave(get)
  },

  // --- Cover letter ---
  updateLetterField: (field, value) => {
    set((s) => ({ letter: { ...s.letter, [field]: value } }))
    debouncedSave(get)
  },
  setLetterTemplate: (templateId) => {
    set((s) => ({ letter: { ...s.letter, templateId } }))
    debouncedSave(get)
  },
  setLetterTheme: (themeId) => {
    set((s) => ({ letter: { ...s.letter, themeId } }))
    debouncedSave(get)
  },

  // --- AI quick generation ---
  applyGeneratedCV: (generated) => {
    set((s) => ({
      cv: {
        ...s.cv,
        personalInfo: { ...s.cv.personalInfo, ...generated.personalInfo },
        experiences: generated.experiences?.length ? generated.experiences.map((e) => ({ id: crypto.randomUUID(), ...e })) : s.cv.experiences,
        educations: generated.educations?.length ? generated.educations.map((e) => ({ id: crypto.randomUUID(), ...e })) : s.cv.educations,
        skills: generated.skills?.length ? generated.skills.map((sk) => ({ id: crypto.randomUUID(), ...sk })) : s.cv.skills,
      },
    }))
    debouncedSave(get)
  },

  resetAll: async () => {
    const { cvId } = get()
    if (cvId) {
      try { await deleteCV(cvId) } catch { }
    }
    set({ cvId: null, cv: structuredClone(defaultCV), letter: structuredClone(defaultCoverLetter) })
  },
}))
