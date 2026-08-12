import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import aiRoutes from './routes/ai.routes.js'
import cvRoutes from './routes/cv.routes.js'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json({ limit: '10mb' }))

app.get('/health', (req, res) => res.json({ status: 'ok' }))

app.use('/api/ai', aiRoutes)
app.use('/api/cvs', cvRoutes)

app.listen(PORT, () => {
  console.log(`Backend démarré sur http://localhost:${PORT}`)
  if (!process.env.ANTHROPIC_API_KEY) {
    console.warn('⚠️  ANTHROPIC_API_KEY non définie — les routes /api/ai renverront une erreur tant que la clé n\'est pas configurée dans .env')
  }
})
