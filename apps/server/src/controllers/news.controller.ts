import { Request, Response } from 'express'
import newsModel from '../models/news.model'

export default {
  async getAll(_req: Request, res: Response) {
    const news = await newsModel.getAll()
    res.status(200).json(news)
  },

  async create(req: Request, res: Response) {
    const { title, content, source, url, date } = req.body
    const newNews = await newsModel.create({
      title,
      content,
      source,
      url,
      date,
    })
    res.status(201).json(newNews)
  },
}
