import { useRef, useState, useEffect } from 'react'
import { ImagePlus, X } from 'lucide-react'

export default function ImageUploader({
  label,
  currentUrl,
  onFileSelect,
  aspectClass = 'aspect-video',
  accept = 'image/*',
  hint = 'JPG, PNG, atau WEBP (maks 4MB)',
}) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(currentUrl || '')

  useEffect(() => {
    setPreview(currentUrl || '')
  }, [currentUrl])

  const handleChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const objUrl = URL.createObjectURL(file)
    setPreview(objUrl)
    onFileSelect?.(file)
  }

  const handleClear = () => {
    setPreview('')
    if (inputRef.current) inputRef.current.value = ''
    onFileSelect?.(null)
  }

  return (
    <div>
      {label && (
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c6168] dark:text-zinc-400">
          {label}
        </label>
      )}
      <div
        onClick={() => inputRef.current?.click()}
        className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-dashed border-black/20 bg-black/[0.02] transition-colors hover:border-black/40 dark:border-white/20 dark:bg-white/[0.02] dark:hover:border-white/40 ${aspectClass}`}
      >
        {preview ? (
          <>
            <img src={preview} alt="Preview" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
              <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0b0c0e]">
                Ganti Foto
              </span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleClear()
              }}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-white hover:bg-black"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
            <ImagePlus className="h-6 w-6 text-[#767b82] dark:text-zinc-500" />
            <span className="text-xs font-medium text-[#5c6168] dark:text-zinc-300">
              Klik untuk upload foto
            </span>
            <span className="text-[10px] text-[#767b82] dark:text-zinc-500">{hint}</span>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />
    </div>
  )
}
