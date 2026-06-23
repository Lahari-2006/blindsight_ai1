import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
})

export async function analyzeImage(file) {
  const formData = new FormData()
  formData.append('file', file)
  const response = await api.post('/api/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}

export async function fetchHistory() {
  const response = await api.get('/api/history')
  return response.data
}

export async function fetchHistoryById(id) {
  const response = await api.get(`/api/history/${id}`)
  return response.data
}

export async function deleteHistoryById(id) {
  const response = await api.delete(`/api/history/${id}`)
  return response.data
}

export default api
