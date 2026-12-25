import cors from 'cors'
import express from 'express'
import { errorHandler, notFound } from './errors'
import { applicationRoutes } from './routes/applications'
import { blogRoutes } from './routes/blog'
import { catalogRoutes } from './routes/catalog'
import { productRoutes } from './routes/products'
import { searchRoutes } from './routes/search'

const port = Number(process.env.API_PORT ?? 3001)
const allowedOrigin = process.env.API_CORS_ORIGIN ?? 'http://localhost:3000'

const app = express()
app.disable('x-powered-by')
app.use(cors({ origin: allowedOrigin }))

app.use('/api/products', productRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/blog', blogRoutes)
app.use('/api/applications', applicationRoutes)
app.use('/api', catalogRoutes)

app.use(() => {
  throw notFound('Böyle bir uç yok')
})
app.use(errorHandler)

// Yalnızca bu bilgisayardan erişilir
app.listen(port, 'localhost', (error) => {
  if (error) throw error
  console.log(`API hazır: http://localhost:${port}/api`)
})
