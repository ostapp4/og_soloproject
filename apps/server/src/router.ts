import express from 'express'
import newsController from './controllers/news.controller'
import commentController from './controllers/comment.controller'

const router = express.Router()

router.get('/news', newsController.getAll)
router.post('/news', newsController.create)

router.get('/news/:id', newsController.getOne)

router.get('/news/:id/comments', commentController.getNewsById)
router.post('/news/:id/comments', commentController.createComment)

export default router
