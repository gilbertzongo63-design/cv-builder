import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

router.get('/', async (_req, res) => {
  try {
    const cvs = await prisma.cv.findMany({ orderBy: { updatedAt: 'desc' } })
    res.json(cvs)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const cv = await prisma.cv.findUnique({ where: { id: req.params.id } })
    if (!cv) return res.status(404).json({ error: 'CV introuvable' })
    res.json(cv)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { title, templateId, themeId, hasPhoto, photoUrl, data } = req.body
    const cv = await prisma.cv.create({
      data: { title, templateId, themeId, hasPhoto, photoUrl, data },
    })
    res.status(201).json(cv)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const { title, templateId, themeId, hasPhoto, photoUrl, data } = req.body
    const cv = await prisma.cv.update({
      where: { id: req.params.id },
      data: { title, templateId, themeId, hasPhoto, photoUrl, data },
    })
    res.json(cv)
  } catch (err) {
    if (err.code === 'P2025') return res.status(404).json({ error: 'CV introuvable' })
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await prisma.cv.delete({ where: { id: req.params.id } })
    res.json({ ok: true })
  } catch (err) {
    if (err.code === 'P2025') return res.status(404).json({ error: 'CV introuvable' })
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

export default router
