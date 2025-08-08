import prisma from './prisma'

export default {
  async getAll() {
    return prisma.news.findMany({})
  },

  async create(data: {
    title: string
    content: string
    source: string
    url: string
    date: Date
  }) {
    return prisma.news.create({
      data,
    })
  },
}
