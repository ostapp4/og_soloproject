import prisma from './prisma'

export default {
  async getAllForList() {
    return prisma.news.findMany({
      orderBy: { date: 'desc' },
      select: {
        id: true,
        title: true,
        date: true,
        _count: { select: { comments: true } },
      },
    })
  },

  async getOne(id: number) {
    return prisma.news.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        date: true,
        content: true,

        url: true,
      },
    })
  },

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
    return prisma.news.create({ data })
  },
}
