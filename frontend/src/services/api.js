import axios from 'axios'
import { API_URL } from '@/config/env'

const api = axios.create({
  baseURL: API_URL,
  timeout: 30_000, // the free Render instance can take a while to wake up
})

/** Fetch all blog posts for the logbook. Always resolves to an array. */
export async function getBlogs() {
  const { data } = await api.get('/blogs')
  return Array.isArray(data) ? data : []
}

/** Ping the backend so the (sleeping) Render instance starts booting early. */
export async function warmUpServer() {
  await api.get('/health')
}

export default api
