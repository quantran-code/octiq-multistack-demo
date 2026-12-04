import { describe, expect, it } from 'vitest'
import { handleHealth } from './health'

describe('health', () => {
  it('returns ok for GET /health', () => {
    const response = handleHealth('GET', '/health')

    expect(response.statusCode).toBe(200)
    expect(response.headers['content-type']).toBe('application/json')
    expect(JSON.parse(response.body)).toEqual({ status: 'ok' })
  })

  it('rejects non-GET methods on /health', () => {
    const response = handleHealth('POST', '/health')

    expect(response.statusCode).toBe(405)
    expect(response.headers['content-type']).toBe('application/json')
  })

  it('returns not found for an unknown path', () => {
    const response = handleHealth('GET', '/unknown')

    expect(response.statusCode).toBe(404)
    expect(response.headers['content-type']).toBe('application/json')
  })
})
