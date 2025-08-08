import express, { Express, Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import router from './router'

dotenv.config()
const app: Express = express()
const port = process.env.PORT
app.get('/', (_: Request, res: Response) => {
  res.send('Express + TypeScript Server')
})
app.listen(port, () => {
  console.log(`⚡️[server]: Server is running at http://localhost:${port}`)
})
app.use(cors())
app.use(express.json())
app.use(router)
