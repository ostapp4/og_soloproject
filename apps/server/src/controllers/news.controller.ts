import { Request, Response } from 'express'
import newsModel from '../models/news.model'

export default {
  async getAll(_req: Request, res: Response) {
    try {
      const items = await newsModel.getAllForList()
      const result = items.map((n) => ({
        id: n.id,
        title: n.title,
        date: n.date instanceof Date ? n.date.toISOString() : String(n.date),
        commentsCount: n._count.comments,
      }))
      res.status(200).json(result)
    } catch (e) {
      res.status(500).json({ message: 'Error fetching news list' })
    }
  },

  async getOne(req: Request, res: Response) {
    try {
      const id = Number(req.params.id)
      if (Number.isNaN(id))
        return res.status(400).json({ message: 'Invalid id' })

      const n = await newsModel.getOne(id)
      if (!n) return res.status(404).json({ message: 'News not found' })

      res.status(200).json({
        id: n.id,
        title: n.title,
        date: n.date instanceof Date ? n.date.toISOString() : String(n.date),
        content: n.content,
      })
    } catch (e) {
      res.status(500).json({ message: 'Error fetching news detail' })
    }
  },

  async create(req: Request, res: Response) {
    try {
      const { title, content, source, url, date } = req.body
      if (!title || !content || !source || !url || !date) {
        return res
          .status(400)
          .json({ message: 'title, content, source, url, date son requeridos' })
      }
      const created = await newsModel.create({
        title,
        content,
        source,
        url,
        date: new Date(date),
      })
      res.status(201).json(created)
    } catch (e) {
      res.status(500).json({ message: 'Error creating news' })
    }
  },
}
