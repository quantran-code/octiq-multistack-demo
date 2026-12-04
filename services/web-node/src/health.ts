export type HealthBody = {
  status: 'ok'
}

export type HealthResponse = {
  statusCode: number
  headers: { 'content-type': string }
  body: string
}

export function handleHealth(method: string, path: string): HealthResponse {
  if (path !== '/health') {
    return {
      statusCode: 404,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ error: 'not found' }),
    }
  }

  if (method !== 'GET') {
    return {
      statusCode: 405,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ error: 'method not allowed' }),
    }
  }

  const body: HealthBody = { status: 'ok' }

  return {
    statusCode: 200,
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  }
}
