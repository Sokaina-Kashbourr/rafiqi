/**
 * Application Configuration Constants
 */

export const config = {
  app: {
    name: 'Rafiq Platform',
    version: '1.0.0',
  },
  api: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
    timeout: 30000, // 30 seconds
  },
  storage: {
    tokenKey: 'token',
    userKey: 'user',
  },
  pagination: {
    defaultPageSize: 10,
    pageSizeOptions: [10, 20, 50, 100],
  },
} as const

