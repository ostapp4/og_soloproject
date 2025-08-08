import commentModel from '../models/comment.model'
import { Request, Response } from 'express'

export default {
  async getNewsById(req: Request, res: Response) {
    const newsId = Number(req.params.id)
    const comments = await commentModel.getNewsById(newsId)
    res.status(200).json(comments)
  },

  async createComment(req: Request, res: Response) {
    const newsId = Number(req.params.id)
    const { author, text } = req.body
    const newComment = await commentModel.create(newsId, author, text)
    res.status(201).json(newComment)
  },
}
