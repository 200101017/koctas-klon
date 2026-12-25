import type { NextFunction, Request, Response } from 'express'
import type { ApiError } from '../types/api'

export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message)
  }
}

export const notFound = (message: string) => new HttpError(404, 'NOT_FOUND', message)
export const badRequest = (message: string) => new HttpError(400, 'BAD_REQUEST', message)

// Express, hata yakalayıcıyı dört parametresinden tanır; next kullanılmasa da silinmemeli
export function errorHandler(error: unknown, _req: Request, res: Response<ApiError>, _next: NextFunction) {
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: { code: error.code, message: error.message } })
    return
  }
  console.error(error)
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Beklenmeyen bir hata oluştu' } })
}
