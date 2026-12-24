import {
  deleteMedia,
  mapAward,
  mapAwardPhoto,
  mapProfile,
  mapProject,
  mapTool,
  mapTraining,
  supabase,
  uploadMedia,
} from './supabaseClient'

const toErr = (error) => {
  const err = new Error(error?.message || 'Terjadi kesalahan.')
  err.response = { data: { message: err.message } }
  return err
}

const getFirstProfileRow = async () => {
  const { data } = await supabase.from('profile_settings').select('*').order('id').limit(1).maybeSingle()
  if (data) return data
  const { data: created, error } = await supabase.from('profile_settings').insert([{}]).select().single()
  if (error) throw toErr(error)
  return created
}

const parseBool = (val, fallback = true) => {
  if (val === undefined || val === null || val === '') return fallback
  if (typeof val === 'boolean') return val
  return val === '1' || val === 'true'
}

const parseJson = (val, fallback = []) => {
  if (val === undefined || val === null) return fallback
  if (typeof val !== 'string') return val
  try {
    return JSON.parse(val)
  } catch {
    return fallback
  }
}

const slugify = (text) =>
  `${(text || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'project'}-${Date.now().toString(36).slice(-4)}`

// ---------------- AUTH ----------------
export const adminLogin = async ({ email, password }) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw toErr(error)
  return {
    token: data.session?.access_token,
    user: {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || 'Admin VRITA',
    },
  }
}

export const adminLogout = async () => {
  await supabase.auth.signOut()
  return { message: 'Logged out' }
}

export const adminMe = async () => {
  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) throw toErr(error || new Error('Not authenticated'))
  return {
    user: {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || 'Admin VRITA',
    },
  }
}

export const updateAdminAccount = async ({ name, email, password }) => {
  const payload = { data: { name } }
  if (email) payload.email = email
  if (password) payload.password = password
  const { data, error } = await supabase.auth.updateUser(payload)
  if (error) throw toErr(error)
  return {
    user: {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || name || 'Admin VRITA',
    },
  }
}

// ---------------- DASHBOARD ----------------
export const fetchAdminDashboard = async () => {
  const [p, a, t, m] = await Promise.all([
    supabase.from('projects').select('id', { count: 'exact', head: true }),
    supabase.from('awards').select('id', { count: 'exact', head: true }),
    supabase.from('trainings').select('id', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('is_read', false),
  ])
  return {
    projects_count: p.count ?? 0,
    awards_count: a.count ?? 0,
    trainings_count: t.count ?? 0,
    unread_messages_count: m.count ?? 0,
  }
}

// ---------------- PROFILE / HERO / ABOUT / LANYARD ----------------
export const fetchAdminProfile = async () => {
  const row = await getFirstProfileRow()
  return { profile: mapProfile(row) }
}

export const updateAdminProfile = async (formData) => {
  const existing = await getFirstProfileRow()
  const patch = {}

  const textFields = [
    'full_name',
    'display_name',
    'monogram',
    'hero_outline_text',
    'bio',
    'location',
    'availability_text',
    'email',
    'github_url',
    'linkedin_url',
    'instagram_url',
    'default_theme',
    'support_badge_label',
    'support_badge_url',
  ]
  for (const field of textFields) {
    if (formData.has(field)) patch[field] = formData.get(field)
  }
  if (formData.has('is_verified_badge')) {
    patch.is_verified_badge = parseBool(formData.get('is_verified_badge'))
  }
  if (formData.has('support_badge_enabled')) {
    patch.support_badge_enabled = parseBool(formData.get('support_badge_enabled'))
  }
  if (formData.has('support_badge_count')) {
    patch.support_badge_count = Number(formData.get('support_badge_count')) || 0
  }
  for (const jf of ['stats', 'currently', 'traits', 'education', 'lanyard']) {
    if (formData.has(jf)) patch[jf] = parseJson(formData.get(jf), jf === 'lanyard' ? {} : [])
  }

  const heroFile = formData.get('hero_image')
  if (heroFile instanceof File) {
    patch.hero_image_path = await uploadMedia(heroFile, existing.hero_image_path, 'profile')
  }
  const avatarFile = formData.get('avatar')
  if (avatarFile instanceof File) {
    patch.avatar_path = await uploadMedia(avatarFile, existing.avatar_path, 'profile')
  }
  const lanyardFile = formData.get('lanyard_photo')
  if (lanyardFile instanceof File) {
    patch.lanyard_photo_path = await uploadMedia(lanyardFile, existing.lanyard_photo_path, 'lanyard')
  }
  if (parseBool(formData.get('remove_lanyard_photo'), false)) {
    await deleteMedia(existing.lanyard_photo_path)
    patch.lanyard_photo_path = null
  }
  const resumeFile = formData.get('resume_file')
  if (resumeFile instanceof File) {
    patch.resume_path = await uploadMedia(resumeFile, existing.resume_path, 'resume')
  }

  const { data, error } = await supabase
    .from('profile_settings')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', existing.id)
    .select()
    .single()

  if (error) throw toErr(error)
  return { profile: mapProfile(data) }
}

// ---------------- SECTION COPY ----------------
export const fetchAdminSections = async () => {
  const { data, error } = await supabase.from('section_contents').select('*').order('id')
  if (error) throw toErr(error)
  return { sections: data || [] }
}

export const updateAdminSections = async (sections) => {
  const rows = (sections || []).map((s) => ({
    section_key: s.section_key,
    eyebrow: s.eyebrow ?? null,
    title: s.title ?? null,
    subtitle: s.subtitle ?? null,
    cta_label: s.cta_label ?? null,
    cta_url: s.cta_url ?? null,
    updated_at: new Date().toISOString(),
  }))
  const { data, error } = await supabase
    .from('section_contents')
    .upsert(rows, { onConflict: 'section_key' })
    .select()
  if (error) throw toErr(error)
  return { sections: data || [] }
}

// ---------------- GENERIC CRUD ----------------
const TABLE_MAP = {
  projects: { table: 'projects', map: mapProject, order: 'sort_order' },
  capabilities: { table: 'capabilities', map: (x) => x, order: 'sort_order' },
  tools: { table: 'tech_tools', map: mapTool, order: 'sort_order' },
  awards: { table: 'awards', map: mapAward, order: 'sort_order' },
  'award-photos': { table: 'award_photos', map: mapAwardPhoto, order: 'sort_order' },
  trainings: { table: 'trainings', map: mapTraining, order: 'sort_order' },
  messages: { table: 'contact_messages', map: (x) => x, order: 'created_at', desc: true },
}

export const adminList = async (resource) => {
  const cfg = TABLE_MAP[resource]
  const { data, error } = await supabase
    .from(cfg.table)
    .select('*')
    .order(cfg.order, { ascending: !cfg.desc })
  if (error) throw toErr(error)
  return { data: (data || []).map(cfg.map) }
}

export const adminCreate = async (resource, payload) => {
  const cfg = TABLE_MAP[resource]
  let row = {}

  if (resource === 'projects') {
    const thumb = payload.get('thumbnail')
    row = {
      title: payload.get('title') || null,
      slug: slugify(payload.get('title')),
      category: payload.get('category') || 'technical',
      summary: payload.get('summary') || null,
      description: payload.get('description') || null,
      framework_badge: payload.get('framework_badge') || null,
      tech_icons: parseJson(payload.get('tech_icons'), []),
      live_url: payload.get('live_url') || null,
      repo_url: payload.get('repo_url') || null,
      is_featured: parseBool(payload.get('is_featured'), false),
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
      thumbnail_path: thumb instanceof File ? await uploadMedia(thumb, null, 'projects') : null,
    }
  } else if (resource === 'capabilities') {
    row = {
      number_label: payload.number_label || '01',
      title: payload.title || null,
      description: payload.description || null,
      icon_name: payload.icon_name || 'code',
      skills: payload.skills || [],
      is_active: payload.is_active !== false,
      sort_order: Number(payload.sort_order || 0),
    }
  } else if (resource === 'tools') {
    const iconFile = payload.get('icon_file')
    row = {
      name: payload.get('name') || null,
      icon_key: payload.get('icon_key') || 'code',
      icon_path: iconFile instanceof File ? await uploadMedia(iconFile, null, 'tools') : null,
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
    }
  } else if (resource === 'awards') {
    const cert = payload.get('certificate_file')
    row = {
      title: payload.get('title') || null,
      issuer: payload.get('issuer') || null,
      year: payload.get('year') || null,
      description: payload.get('description') || null,
      icon_name: payload.get('icon_name') || 'trophy',
      certificate_url: payload.get('certificate_url') || null,
      certificate_file_path: cert instanceof File ? await uploadMedia(cert, null, 'awards') : null,
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
    }
  } else if (resource === 'award-photos') {
    const img = payload.get('image')
    row = {
      image_path: img instanceof File ? await uploadMedia(img, null, 'awards') : null,
      caption: payload.get('caption') || null,
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
    }
  } else if (resource === 'trainings') {
    const img = payload.get('image')
    const cert = payload.get('certificate_file')
    row = {
      title: payload.get('title') || null,
      organizer: payload.get('organizer') || null,
      date_label: payload.get('date_label') || null,
      description: payload.get('description') || null,
      badge_label: payload.get('badge_label') || null,
      certificate_url: payload.get('certificate_url') || null,
      image_path: img instanceof File ? await uploadMedia(img, null, 'trainings') : null,
      certificate_file_path: cert instanceof File ? await uploadMedia(cert, null, 'trainings') : null,
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
    }
  }

  const { data, error } = await supabase.from(cfg.table).insert([row]).select().single()
  if (error) throw toErr(error)
  return { data: cfg.map(data) }
}

export const adminUpdate = async (resource, id, payload) => {
  const cfg = TABLE_MAP[resource]
  const { data: existing } = await supabase.from(cfg.table).select('*').eq('id', id).single()
  let patch = {}

  if (resource === 'projects') {
    patch = {
      title: payload.get('title') || null,
      category: payload.get('category') || 'technical',
      summary: payload.get('summary') || null,
      description: payload.get('description') || null,
      framework_badge: payload.get('framework_badge') || null,
      tech_icons: parseJson(payload.get('tech_icons'), []),
      live_url: payload.get('live_url') || null,
      repo_url: payload.get('repo_url') || null,
      is_featured: parseBool(payload.get('is_featured'), false),
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
    }
    const thumb = payload.get('thumbnail')
    if (thumb instanceof File) {
      patch.thumbnail_path = await uploadMedia(thumb, existing?.thumbnail_path, 'projects')
    }
  } else if (resource === 'capabilities') {
    patch = {
      number_label: payload.number_label || '01',
      title: payload.title || null,
      description: payload.description || null,
      icon_name: payload.icon_name || 'code',
      skills: payload.skills || [],
      is_active: payload.is_active !== false,
      sort_order: Number(payload.sort_order || 0),
    }
  } else if (resource === 'tools') {
    patch = {
      name: payload.get('name') || null,
      icon_key: payload.get('icon_key') || 'code',
      sort_order: Number(payload.get('sort_order') || 0),
    }
    const iconFile = payload.get('icon_file')
    if (iconFile instanceof File) {
      patch.icon_path = await uploadMedia(iconFile, existing?.icon_path, 'tools')
    } else if (parseBool(payload.get('remove_icon'), false)) {
      await deleteMedia(existing?.icon_path)
      patch.icon_path = null
    }
  } else if (resource === 'awards') {
    patch = {
      title: payload.get('title') || null,
      issuer: payload.get('issuer') || null,
      year: payload.get('year') || null,
      description: payload.get('description') || null,
      icon_name: payload.get('icon_name') || 'trophy',
      certificate_url: payload.get('certificate_url') || null,
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
    }
    const cert = payload.get('certificate_file')
    if (cert instanceof File) {
      patch.certificate_file_path = await uploadMedia(cert, existing?.certificate_file_path, 'awards')
    }
  } else if (resource === 'award-photos') {
    patch = {
      caption: payload.get('caption') || null,
      sort_order: Number(payload.get('sort_order') || 0),
    }
    const img = payload.get('image')
    if (img instanceof File) {
      patch.image_path = await uploadMedia(img, existing?.image_path, 'awards')
    }
  } else if (resource === 'trainings') {
    patch = {
      title: payload.get('title') || null,
      organizer: payload.get('organizer') || null,
      date_label: payload.get('date_label') || null,
      description: payload.get('description') || null,
      badge_label: payload.get('badge_label') || null,
      certificate_url: payload.get('certificate_url') || null,
      is_active: parseBool(payload.get('is_active'), true),
      sort_order: Number(payload.get('sort_order') || 0),
    }
    const img = payload.get('image')
    if (img instanceof File) {
      patch.image_path = await uploadMedia(img, existing?.image_path, 'trainings')
    }
    const cert = payload.get('certificate_file')
    if (cert instanceof File) {
      patch.certificate_file_path = await uploadMedia(cert, existing?.certificate_file_path, 'trainings')
    }
  }

  const { data, error } = await supabase
    .from(cfg.table)
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()
  if (error) throw toErr(error)
  return { data: cfg.map(data) }
}

export const adminDelete = async (resource, id) => {
  const cfg = TABLE_MAP[resource]
  const { data: existing } = await supabase.from(cfg.table).select('*').eq('id', id).maybeSingle()
  if (existing) {
    for (const col of ['thumbnail_path', 'icon_path', 'image_path', 'certificate_file_path']) {
      if (existing[col]) await deleteMedia(existing[col])
    }
  }
  const { error } = await supabase.from(cfg.table).delete().eq('id', id)
  if (error) throw toErr(error)
  return { message: 'Deleted' }
}

export const markMessageRead = async (id, isRead = true) => {
  const { data, error } = await supabase
    .from('contact_messages')
    .update({ is_read: isRead })
    .eq('id', id)
    .select()
    .single()
  if (error) throw toErr(error)
  return { data }
}
