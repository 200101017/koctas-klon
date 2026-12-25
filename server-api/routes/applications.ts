import { json, Router } from 'express'
import type { ApiResponse } from '../../types/api'
import type { ApplicationReceipt } from '../../types/content'
import { emailAddress, phoneNumber } from '../../utils/validators'
import { badRequest } from '../errors'

const types = ['wholesale', 'b2b', 'export', 'seller', 'supplier', 'contact']

export const applicationRoutes = Router()

/** Başvuruyu denetler ve numara verir. Kişisel bilgi olduğu için hiçbir yere kaydedilmez. */
applicationRoutes.post('/', json({ limit: '10kb' }), (req, res) => {
  const fields: unknown = req.body
  const read = (name: string): string => {
    const value = fields && typeof fields === 'object' ? (fields as Record<string, unknown>)[name] : undefined
    return typeof value === 'string' ? value.trim() : ''
  }
  if (!types.includes(read('type'))) throw badRequest('Başvuru türü geçersiz')
  if (!read('name') || !read('message')) throw badRequest('Ad ve mesaj zorunlu')
  const problem = emailAddress(read('email')) ?? phoneNumber(read('phone'))
  if (problem) throw badRequest(problem)

  const body: ApiResponse<ApplicationReceipt> = { data: { reference: `BV${Date.now()}` } }
  res.status(201).json(body)
})
