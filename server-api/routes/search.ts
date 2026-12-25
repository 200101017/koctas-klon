import { Router } from 'express'
import type { ApiResponse } from '../../types/api'
import type { SearchSuggestions } from '../../types/catalog'
import { badRequest } from '../errors'
import { matchesText, normalize, queryProducts } from '../productQuery'
import { brands, categories, products } from '../store'

export const searchRoutes = Router()

function readTerm(value: unknown): string {
  if (typeof value !== 'string' || !value.trim()) throw badRequest('q parametresi zorunlu')
  return value.trim()
}

searchRoutes.get('/', (req, res) => {
  readTerm(req.query.q)
  res.json(queryProducts(req.query))
})

searchRoutes.get('/suggestions', (req, res) => {
  const term = readTerm(req.query.q)
  const includesTerm = (item: { name: string }) => normalize(item.name).includes(normalize(term))
  const allCategories = categories.flatMap(({ slug, name, children }) => [{ slug, name }, ...children])

  const data: SearchSuggestions = {
    products: products
      .filter((product) => matchesText(product, term))
      .slice(0, 6)
      .map(({ id, brand, name }) => ({ id, brand, name })),
    categories: allCategories.filter(includesTerm).slice(0, 4),
    brands: brands.filter(includesTerm).slice(0, 4),
  }
  const body: ApiResponse<SearchSuggestions> = { data }
  res.json(body)
})
