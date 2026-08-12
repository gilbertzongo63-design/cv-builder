import { Router } from 'express'
import Anthropic from '@anthropic-ai/sdk'

const router = Router()

function getClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY manquante. Ajoutez votre clé API Anthropic dans le fichier .env du backend (voir .env.example)."
    )
  }
  return new Anthropic({ apiKey })
}

// Base de connaissance simple injectée dans le prompt système (à enrichir librement)
const SUPPORT_SYSTEM_PROMPT = `Tu es l'assistant d'aide intégré à une application de création de CV et lettres de motivation.
Tu réponds uniquement aux questions concernant l'utilisation de l'application : édition du CV, choix des modèles et couleurs,
ajout de photo, export PDF/Word, et fonctionnement de la génération rapide de CV.
Réponds en français, de façon brève et concrète. Si la question sort de ce cadre, réoriente poliment l'utilisateur.`

// --- Chat d'aide ---
router.post('/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body
    if (!message) return res.status(400).json({ error: 'message requis' })

    const client = getClient()

    const messages = [
      ...history
        .filter((h) => h.role === 'user' || h.role === 'assistant')
        .map((h) => ({ role: h.role, content: h.text })),
      { role: 'user', content: message },
    ]

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 500,
      system: SUPPORT_SYSTEM_PROMPT,
      messages,
    })

    const reply = response.content.map((c) => (c.type === 'text' ? c.text : '')).join('\n')
    res.json({ reply })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

// --- Génération rapide de CV pour un domaine donné ---
router.post('/quick-generate', async (req, res) => {
  try {
    const { domain } = req.body
    if (!domain) return res.status(400).json({ error: 'domain requis' })

    const client = getClient()

    const systemPrompt = `Tu génères un contenu de CV réaliste et générique pour un domaine donné.
Réponds STRICTEMENT en JSON valide, sans texte avant/après, avec cette forme exacte :
{
  "personalInfo": { "title": "string", "summary": "string" },
  "experiences": [ { "role": "string", "company": "string", "location": "string", "startDate": "string", "endDate": "string", "description": "string" } ],
  "educations": [ { "degree": "string", "school": "string", "startDate": "string", "endDate": "string" } ],
  "skills": [ { "name": "string", "level": 1-5 } ]
}
Fournis 2 expériences, 1 formation, et 5 compétences plausibles pour ce domaine. Le contenu doit rester générique (pas de faux nom d'entreprise réel ni de fausse identité), à personnaliser par l'utilisateur.`

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: 'user', content: `Domaine / poste visé : ${domain}` }],
    })

    const text = response.content.map((c) => (c.type === 'text' ? c.text : '')).join('\n')
    const cleaned = text.replace(/```json|```/g, '').trim()
    const parsed = JSON.parse(cleaned)

    res.json(parsed)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

export default router
