import client from './client'

// Auth
export const adminLogin = async (credentials) => {
  const { data } = await client.post('/admin/login', credentials)
  return data
}
export const adminLogout = async () => {
  const { data } = await client.post('/admin/logout')
  return data
}
export const adminMe = async () => {
  const { data } = await client.get('/admin/me')
  return data
}
export const updateAdminAccount = async (payload) => {
  const { data } = await client.put('/admin/account', payload)
  return data
}

// Dashboard
export const fetchAdminDashboard = async () => {
  const { data } = await client.get('/admin/dashboard')
  return data
}

// Profile & Hero
export const fetchAdminProfile = async () => {
  const { data } = await client.get('/admin/profile')
  return data
}
export const updateAdminProfile = async (formData) => {
  formData.append('_method', 'PUT')
  const { data } = await client.post('/admin/profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

// Section Copy
export const fetchAdminSections = async () => {
  const { data } = await client.get('/admin/sections')
  return data
}
export const updateAdminSections = async (sections) => {
  const { data } = await client.put('/admin/sections', { sections })
  return data
}

// Generic CRUD helpers
export const adminList = async (resource) => {
  const { data } = await client.get(`/admin/${resource}`)
  return data
}
export const adminCreate = async (resource, payload, isMultipart = false) => {
  const config = isMultipart ? { headers: { 'Content-Type': 'multipart/form-data' } } : undefined
  const { data } = await client.post(`/admin/${resource}`, payload, config)
  return data
}
export const adminUpdate = async (resource, id, payload, isMultipart = false) => {
  if (isMultipart) {
    payload.append('_method', 'PUT')
    const { data } = await client.post(`/admin/${resource}/${id}`, payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  }
  const { data } = await client.put(`/admin/${resource}/${id}`, payload)
  return data
}
export const adminDelete = async (resource, id) => {
  const { data } = await client.delete(`/admin/${resource}/${id}`)
  return data
}

// Messages
export const markMessageRead = async (id, isRead = true) => {
  const { data } = await client.patch(`/admin/messages/${id}/read`, { is_read: isRead })
  return data
}
