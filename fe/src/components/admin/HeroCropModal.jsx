import { useEffect, useRef, useState } from 'react'
import { Check, Crop, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { API_BASE_URL } from '../../api/client'

const OUT_W = 900
const OUT_H = 1200

export default function HeroCropModal({
  open,
  imageSrc,
  outlineText = 'PORTFOLIO',
  onClose,
  onApply,
}) {
  const [zoom, setZoom] = useState(1.35)
  const [offset, setOffset] = useState({ x: 0, y: 80 })
  const [resolvedSrc, setResolvedSrc] = useState('')
  const [exporting, setExporting] = useState(false)
  const dragging = useRef(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (!open || !imageSrc) return
    setZoom(1.35)
    setOffset({ x: 0, y: 80 })

    // Local blob URLs already have zero CORS issues
    if (imageSrc.startsWith('blob:') || imageSrc.startsWith('data:')) {
      setResolvedSrc(imageSrc)
      return
    }

    // Fetch saved hero image via CORS-enabled Laravel API endpoint as a same-origin blob
    let active = true
    let createdBlob = null
    setResolvedSrc(imageSrc)
    fetch(`${API_BASE_URL}/media/hero?t=${Date.now()}`)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!active || !blob) return
        createdBlob = URL.createObjectURL(blob)
        setResolvedSrc(createdBlob)
      })
      .catch(() => {})

    return () => {
      active = false
      if (createdBlob) URL.revokeObjectURL(createdBlob)
    }
  }, [open, imageSrc])

  if (!open || !imageSrc) return null

  const applyPreset = (preset) => {
    if (preset === 'full') {
      setZoom(1)
      setOffset({ x: 0, y: 0 })
    } else if (preset === 'three-quarter') {
      setZoom(1.35)
      setOffset({ x: 0, y: 95 })
    } else if (preset === 'half') {
      setZoom(1.85)
      setOffset({ x: 0, y: 195 })
    }
  }

  const handleApply = async () => {
    const img = imgRef.current
    if (!img) return
    setExporting(true)
    try {
      const canvas = document.createElement('canvas')
      canvas.width = OUT_W
      canvas.height = OUT_H
      const ctx = canvas.getContext('2d')
      ctx.clearRect(0, 0, OUT_W, OUT_H)

      // Preview viewport is 300x400 (exact 1:3 ratio to 900x1200)
      const scaleFactor = OUT_W / 300
      const baseScale = Math.min(OUT_W / img.naturalWidth, OUT_H / img.naturalHeight)
      const drawW = img.naturalWidth * baseScale * zoom
      const drawH = img.naturalHeight * baseScale * zoom
      const drawX = (OUT_W - drawW) / 2 + offset.x * scaleFactor
      const drawY = OUT_H - drawH + offset.y * scaleFactor

      ctx.drawImage(img, drawX, drawY, drawW, drawH)

      canvas.toBlob(
        (blob) => {
          setExporting(false)
          if (!blob) return
          const file = new File([blob], 'hero-portrait-cropped.png', { type: 'image/png' })
          onApply?.(file, URL.createObjectURL(blob))
        },
        'image/png',
        0.95
      )
    } catch {
      setExporting(false)
      alert('Gagal memproses crop (pastikan gambar sudah dipilih ulang jika dari server berbeda).')
    }
  }

  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="w-full max-w-2xl rounded-3xl border border-sky-400/20 bg-[#0e1627] p-6 text-white shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Crop className="h-5 w-5 text-[#60a5fa]" />
            <div>
              <h2 className="font-display text-lg font-bold">Crop & Preview Foto Hero</h2>
              <p className="text-xs text-[#93a8c7]">Geser foto & atur zoom agar pas di depan teks outline</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#93a8c7] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid items-center gap-6 md:grid-cols-12">
          {/* Interactive Hero Preview Box (300x400 aspect 3:4) */}
          <div className="flex justify-center md:col-span-7">
            <div
              onPointerDown={(e) => {
                dragging.current = true
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (!dragging.current) return
                setOffset((o) => ({
                  x: Math.max(-220, Math.min(220, o.x + e.movementX)),
                  y: Math.max(-180, Math.min(360, o.y + e.movementY)),
                }))
              }}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
              className="relative h-[400px] w-[300px] cursor-grab overflow-hidden rounded-2xl border border-sky-400/30 bg-[#070b14] active:cursor-grabbing select-none"
              style={{ touchAction: 'none' }}
            >
              {/* Simulated Midnight Persib glow + outline text behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[44%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1d63dc]/35 blur-[55px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden text-center"
              >
                <span className="hero-outline-text font-display text-[64px] font-bold leading-none">
                  {outlineText}
                </span>
              </div>

              {/* Draggable & Zoomable Portrait */}
              {resolvedSrc && (
                <img
                  ref={imgRef}
                  src={resolvedSrc}
                  alt="Crop preview"
                  draggable="false"
                  style={{
                    transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                    transformOrigin: 'bottom center',
                  }}
                  className="pointer-events-none absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
                />
              )}

              {/* Subtle bottom guide fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070b14]/85 to-transparent"
              />
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-5 md:col-span-5">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-[#93a8c7]">
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider">
                  <ZoomIn className="h-3.5 w-3.5" /> Zoom
                </span>
                <span className="font-mono-label">{Math.round(zoom * 100)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <ZoomOut className="h-3.5 w-3.5 text-[#647b9e]" />
                <input
                  type="range"
                  min={0.8}
                  max={2.8}
                  step={0.02}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full accent-[#2563eb]"
                />
                <ZoomIn className="h-3.5 w-3.5 text-[#647b9e]" />
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#93a8c7]">
                Preset Cepat
              </p>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset('half')}
                  className="rounded-xl border border-sky-400/20 bg-white/[0.04] px-3.5 py-2.5 text-left text-xs font-medium hover:bg-[#1d63dc]/20"
                >
                  Half Body (Besar & Dekat)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('three-quarter')}
                  className="rounded-xl border border-sky-400/20 bg-white/[0.04] px-3.5 py-2.5 text-left text-xs font-medium hover:bg-[#1d63dc]/20"
                >
                  3/4 Badan (Rekomendasi)
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('full')}
                  className="rounded-xl border border-sky-400/20 bg-white/[0.04] px-3.5 py-2.5 text-left text-xs font-medium hover:bg-[#1d63dc]/20"
                >
                  Full Body (Utuh)
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => applyPreset('full')}
              className="inline-flex items-center gap-1.5 text-xs text-[#93a8c7] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Posisi
            </button>

            <div className="flex flex-col gap-2 pt-2">
              <button
                type="button"
                disabled={exporting}
                onClick={handleApply}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1d63dc] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(29,99,220,0.4)] hover:bg-[#1552be] disabled:opacity-50"
              >
                <Check className="h-4 w-4" />
                {exporting ? 'Memproses...' : 'Terapkan Crop'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#93a8c7] hover:bg-white/5 hover:text-white"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
