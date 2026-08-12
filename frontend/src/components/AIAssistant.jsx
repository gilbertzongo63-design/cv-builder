import { useState } from 'react'
import { Bot, X, Send, Sparkles, MessageCircle } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export default function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('chat') // 'chat' | 'generate'
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Bonjour ! Je peux répondre à vos questions sur l'application, ou générer rapidement un CV pour un domaine précis. Que puis-je faire pour vous ?" },
  ])
  const [input, setInput] = useState('')
  const [domain, setDomain] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { applyGeneratedCV } = useAppStore()

  const sendChat = async () => {
    if (!input.trim()) return
    const userMsg = { role: 'user', text: input }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text, history: messages }),
      })
      if (!res.ok) throw new Error('Backend indisponible')
      const data = await res.json()
      setMessages((m) => [...m, { role: 'assistant', text: data.reply }])
    } catch (e) {
      setError(
        "Le backend IA n'est pas accessible. Vérifiez qu'il tourne sur " + API_URL + " et que la clé API est configurée (voir backend/README.md)."
      )
    } finally {
      setLoading(false)
    }
  }

  const generateQuickCV = async () => {
    if (!domain.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${API_URL}/api/ai/quick-generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain }),
      })
      if (!res.ok) throw new Error('Backend indisponible')
      const data = await res.json()
      applyGeneratedCV(data)
      setMessages((m) => [...m, { role: 'assistant', text: `CV généré pour "${domain}" et appliqué à votre éditeur. Pensez à vérifier et personnaliser le contenu.` }])
      setTab('chat')
    } catch (e) {
      setError(
        "Le backend IA n'est pas accessible. Vérifiez qu'il tourne sur " + API_URL + " et que la clé API est configurée (voir backend/README.md)."
      )
    } finally {
      setLoading(false)
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 w-14 h-14 rounded-full bg-indigo-600 text-white shadow-lg flex items-center justify-center hover:bg-indigo-700 z-50"
      >
        <Bot size={24} />
      </button>
    )
  }

  return (
    <div className="fixed bottom-5 right-5 w-[340px] max-w-[90vw] h-[480px] bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col z-50">
      <div className="flex items-center justify-between px-4 py-3 bg-indigo-600 text-white rounded-t-xl">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <Bot size={18} /> Assistant IA
        </div>
        <button onClick={() => setOpen(false)}><X size={18} /></button>
      </div>

      <div className="flex border-b border-gray-100 text-sm">
        <button
          onClick={() => setTab('chat')}
          className={`flex-1 py-2 flex items-center justify-center gap-1 ${tab === 'chat' ? 'text-indigo-600 border-b-2 border-indigo-600 font-medium' : 'text-gray-500'}`}
        >
          <MessageCircle size={14} /> Aide
        </button>
        <button
          onClick={() => setTab('generate')}
          className={`flex-1 py-2 flex items-center justify-center gap-1 ${tab === 'generate' ? 'text-indigo-600 border-b-2 border-indigo-600 font-medium' : 'text-gray-500'}`}
        >
          <Sparkles size={14} /> Génération rapide
        </button>
      </div>

      {tab === 'chat' ? (
        <>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] px-3 py-2 rounded-lg ${m.role === 'user' ? 'bg-indigo-100 ml-auto' : 'bg-gray-100'}`}>
                {m.text}
              </div>
            ))}
            {loading && <div className="text-xs text-gray-400">L'assistant réfléchit...</div>}
            {error && <div className="text-xs text-red-500">{error}</div>}
          </div>
          <div className="p-2 border-t border-gray-100 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendChat()}
              placeholder="Posez votre question..."
              className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm"
            />
            <button onClick={sendChat} className="p-2 rounded-md bg-indigo-600 text-white"><Send size={14} /></button>
          </div>
        </>
      ) : (
        <div className="flex-1 p-4 space-y-3">
          <p className="text-sm text-gray-600">
            Décrivez le domaine ou poste visé, l'IA génère un résumé, des compétences et des expériences types que vous pourrez ensuite modifier.
          </p>
          <input
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Ex: Comptabilité, Développement web, Marketing digital..."
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
          <button
            onClick={generateQuickCV}
            disabled={loading}
            className="w-full py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Génération...' : 'Générer le CV'}
          </button>
          {error && <div className="text-xs text-red-500">{error}</div>}
        </div>
      )}
    </div>
  )
}
