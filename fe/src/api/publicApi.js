import {
  mapAward,
  mapAwardPhoto,
  mapProfile,
  mapProject,
  mapTool,
  mapTraining,
  supabase,
} from './supabaseClient'

let cachedResumeUrl = ''

export const fetchPortfolio = async () => {
  const [
    profileRes,
    sectionsRes,
    featuredRes,
    capabilitiesRes,
    toolsRes,
    awardsRes,
    awardPhotosRes,
    trainingsRes,
  ] = await Promise.all([
    supabase.from('profile_settings').select('*').order('id').limit(1).maybeSingle(),
    supabase.from('section_contents').select('*').order('id'),
    supabase
      .from('projects')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('sort_order')
      .order('id', { ascending: false }),
    supabase.from('capabilities').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('tech_tools').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('awards').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('award_photos').select('*').eq('is_active', true).order('sort_order'),
    supabase.from('trainings').select('*').eq('is_active', true).order('sort_order'),
  ])

  const profile = mapProfile(profileRes.data)
  if (profile?.resume_url) cachedResumeUrl = profile.resume_url

  const sections = {}
  for (const s of sectionsRes.data || []) {
    sections[s.section_key] = s
  }

  return {
    profile,
    sections,
    featured_projects: (featuredRes.data || []).map(mapProject),
    capabilities: capabilitiesRes.data || [],
    tools: (toolsRes.data || []).map(mapTool),
    awards: (awardsRes.data || []).map(mapAward),
    award_photos: (awardPhotosRes.data || []).map(mapAwardPhoto),
    trainings: (trainingsRes.data || []).map(mapTraining),
  }
}

export const fetchProjects = async (category) => {
  let query = supabase
    .from('projects')
    .select('*')
    .eq('is_active', true)
    .order('sort_order')
    .order('id', { ascending: false })
  if (category === 'technical' || category === 'digital') {
    query = query.eq('category', category)
  }
  const { data, error } = await query
  if (error) throw new Error(error.message)
  return { data: (data || []).map(mapProject) }
}

export const fetchProjectBySlug = async (slug) => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()
  if (error) throw new Error(error.message)
  return { data: mapProject(data) }
}

export const sendContactMessage = async (payload) => {
  const { error } = await supabase.from('contact_messages').insert([
    {
      full_name: payload.full_name,
      email: payload.email,
      message: payload.message,
      is_read: false,
    },
  ])
  if (error) throw new Error(error.message)
  return { message: 'Message sent!' }
}

export const incrementSupportCount = async () => {
  const { data, error } = await supabase.rpc('increment_support_count')
  if (error) throw new Error(error.message)
  return { count: data }
}

export const getResumeDownloadUrl = () => {
  if (cachedResumeUrl) return cachedResumeUrl
  try {
    const raw = localStorage.getItem('vrita_portfolio_cache')
    const parsed = raw ? JSON.parse(raw) : null
    return parsed?.profile?.resume_url || '#'
  } catch {
    return '#'
  }
}
