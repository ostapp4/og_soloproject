import prisma from './prisma'

export default {
  async getNewsById(newsId: number) {
    const comment = await prisma.comment.findMany({
      where: { newsId },
      select: { id: true, author: true, text: true },
      orderBy: { id: 'asc' },
    })
    return comment
  },

  async create(newsId: number, author: string, text: string) {
    const newComment = await prisma.comment.create({
      data: {
        newsId,
        author,
        text,
      },
    })
    return newComment
  },
}
