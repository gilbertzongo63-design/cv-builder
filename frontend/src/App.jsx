import { useRef, useEffect } from 'react'
import { useAppStore } from './store/useAppStore'
import Preview from './components/Preview'
import ExportButtons from './components/ExportButtons'
import AIAssistant from './components/AIAssistant'
import ThemeAndTemplatePicker from './components/editor/ThemeAndTemplatePicker'
import PhotoUpload from './components/editor/PhotoUpload'
import PersonalInfoForm from './components/editor/PersonalInfoForm'
import ExperienceForm from './components/editor/ExperienceForm'
import EducationForm from './components/editor/EducationForm'
import SkillsForm from './components/editor/SkillsForm'
import LanguagesForm from './components/editor/LanguagesForm'
import LetterEditor from './components/editor/LetterEditor'
import { FileEdit, Eye, RotateCcw, Loader2 } from 'lucide-react'

function App() {
  const {
    activeDoc, setActiveDoc,
    mobileView, setMobileView,
    cv, letter, loading, saving,
    setTemplate, setTheme,
    resetAll, loadLatestCV,
  } = useAppStore()

  const previewRef = useRef(null)

  useEffect(() => { loadLatestCV() }, [loadLatestCV])

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-3 bg-white border-b border-gray-200">
        <div className="flex items-center gap-3">
          <h1 className="font-bold text-lg text-indigo-700">MonCV</h1>
          <nav className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveDoc('cv')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${activeDoc === 'cv' ? 'bg-white shadow text-indigo-700' : 'text-gray-500'}`}
            >
              CV
            </button>
            <button
              onClick={() => setActiveDoc('letter')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${activeDoc === 'letter' ? 'bg-white shadow text-indigo-700' : 'text-gray-500'}`}
            >
              Lettre de motivation
            </button>
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {saving && <span className="text-xs text-gray-400 flex items-center gap-1"><Loader2 size={12} className="animate-spin" /> Sauvegarde...</span>}
          <button onClick={resetAll} className="text-xs text-gray-500 hover:text-gray-700 flex items-center gap-1">
            <RotateCcw size={13} /> Réinitialiser
          </button>
          <ExportButtons doc={activeDoc} previewRef={previewRef} cv={cv} letter={letter} />
        </div>
      </header>

      {/* Mobile toggle edit/preview */}
      <div className="md:hidden flex border-b border-gray-200 bg-white">
        <button
          onClick={() => setMobileView('edit')}
          className={`flex-1 py-2 flex items-center justify-center gap-1 text-sm ${mobileView === 'edit' ? 'text-indigo-700 font-medium border-b-2 border-indigo-600' : 'text-gray-500'}`}
        >
          <FileEdit size={14} /> Éditer
        </button>
        <button
          onClick={() => setMobileView('preview')}
          className={`flex-1 py-2 flex items-center justify-center gap-1 text-sm ${mobileView === 'preview' ? 'text-indigo-700 font-medium border-b-2 border-indigo-600' : 'text-gray-500'}`}
        >
          <Eye size={14} /> Aperçu
        </button>
      </div>
      <div className="md:hidden flex justify-center gap-2 py-2 bg-white border-b border-gray-100">
        <ExportButtons doc={activeDoc} previewRef={previewRef} cv={cv} letter={letter} />
      </div>

      {/* Main content */}
      {loading ? (
        <div className="flex-1 flex items-center justify-center text-gray-400">
          <Loader2 size={32} className="animate-spin" />
        </div>
      ) : (
      <div className="flex flex-1 overflow-hidden">
        {/* Editor panel */}
        <div className={`w-full md:w-[46%] overflow-y-auto p-4 space-y-4 ${mobileView === 'preview' ? 'hidden md:block' : 'block'}`}>
          {activeDoc === 'cv' ? (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <ThemeAndTemplatePicker
                  templateId={cv.templateId}
                  themeId={cv.themeId}
                  onTemplateChange={setTemplate}
                  onThemeChange={setTheme}
                />
              </div>
              <PhotoUpload />
              <PersonalInfoForm />
              <ExperienceForm />
              <EducationForm />
              <SkillsForm />
              <LanguagesForm />
            </>
          ) : (
            <LetterEditor />
          )}
        </div>

        {/* Preview panel */}
        <div className={`w-full md:w-[54%] ${mobileView === 'edit' ? 'hidden md:block' : 'block'}`}>
          <Preview ref={previewRef} doc={activeDoc} cv={cv} letter={letter} />
        </div>
      </div>
      )}

      <AIAssistant />
    </div>
  )
}

export default App
