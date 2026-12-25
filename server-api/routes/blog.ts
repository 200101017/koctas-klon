import { Router } from 'express'
import type { ApiResponse } from '../../types/api'
import type { BlogArticle, BlogSummary } from '../../types/catalog'
import { notFound } from '../errors'
import { blog } from '../store'

export const blogRoutes = Router()

blogRoutes.get('/', (_req, res) => {
  const body: ApiResponse<BlogSummary[]> = { data: blog.map(({ sections, ...summary }) => summary) }
  res.json(body)
})

blogRoutes.get('/:slug', (req, res) => {
  const article = blog.find((item) => item.slug === req.params.slug)
  if (!article) throw notFound('Yazı bulunamadı')
  const body: ApiResponse<BlogArticle> = { data: article }
  res.json(body)
})
