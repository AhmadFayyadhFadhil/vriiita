import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

export const MEDIA_BUCKET = 'media'

export const mediaUrl = (path) => {
  if (!path) return null
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(path)
  return data?.publicUrl || null
}

export const deleteMedia = async (path) => {
  if (!path || path.startsWith('http://') || path.startsWith('https://')) return
  await supabase.storage.from(MEDIA_BUCKET).remove([path]).catch(() => {})
}

export const uploadMedia = async (file, oldPath, folder) => {
  if (!file) return oldPath || null
  const ext = (file.name?.split('.').pop() || 'bin').toLowerCase()
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`
  const path = `${folder}/${safeName}`

  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (error) throw new Error(error.message)

  if (oldPath) {
    await deleteMedia(oldPath)
  }
  return path
}

// Normalizers to match the exact shape expected by all React components
export const mapProfile = (p) =>
  p
    ? {
        ...p,
        hero_image_url: mediaUrl(p.hero_image_path),
        avatar_url: mediaUrl(p.avatar_path),
        lanyard_photo_url: mediaUrl(p.lanyard_photo_path),
        resume_url: mediaUrl(p.resume_path),
      }
    : null

export const mapProject = (item) => ({
  ...item,
  thumbnail_url: mediaUrl(item.thumbnail_path),
})

export const mapTool = (item) => ({
  ...item,
  icon_url: mediaUrl(item.icon_path),
})

export const mapAward = (item) => ({
  ...item,
  certificate_file_url: mediaUrl(item.certificate_file_path),
})

export const mapAwardPhoto = (item) => ({
  ...item,
  image_url: mediaUrl(item.image_path),
})

export const mapTraining = (item) => ({
  ...item,
  image_url: mediaUrl(item.image_path),
  certificate_file_url: mediaUrl(item.certificate_file_path),
})
