import client, { API_BASE_URL } from './client'

export const fetchPortfolio = async () => {
  const { data } = await client.get('/portfolio')
  return data
}

export const fetchProjects = async (category) => {
  const params = category ? { category } : undefined
  const { data } = await client.get('/projects', { params })
  return data
}

export const fetchProjectBySlug = async (slug) => {
  const { data } = await client.get(`/projects/${slug}`)
  return data
}

export const sendContactMessage = async (payload) => {
  const { data } = await client.post('/messages', payload)
  return data
}

export const incrementSupportCount = async () => {
  const { data } = await client.post('/support/increment')
  return data
}

export const getResumeDownloadUrl = () => `${API_BASE_URL}/resume/download`
