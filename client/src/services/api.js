const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token')

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (response.status === 204) {
    return null
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    const error = new Error(data.message || data.error?.message || 'Ошибка запроса к серверу')
    error.status = response.status
    error.data = data
    throw error
  }

  return data
}
