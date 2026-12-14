import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { creditLine, stockGallery } from './stock'

/**
 * Image slots. Drop your own files into `src/images/` (see `src/images/README.md`):
 *   hero.jpg, hunters/<id>.jpg, shadows/<name>.jpg, gallery/<anything>.jpg
 * Any of .jpg .jpeg .png .webp .avif works. Vite picks up new files while `npm run dev` is running.
 * When a slot has no file, the original fallback art shows instead (see art.tsx).
 */
const files = import.meta.glob('./images/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const byKey = new Map<string, string>()
for (const [path, url] of Object.entries(files)) {
  const key = path.replace('./images/', '').replace(/\.[^.]+$/, '').toLowerCase()
  byKey.set(key, url)
}

export const imageFor = (key: string) => byKey.get(key.toLowerCase())

export const galleryImages = Object.entries(files)
  .filter(([p]) => p.startsWith('./images/gallery/'))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url]) => ({
    url,
    credit: '',
    source: '',
    caption: path.replace('./images/gallery/', '').replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' '),
  }))

const isDev = import.meta.env.DEV

/** Dev only: save a dropped or picked image into src/images/<slot> via the Vite dev server. */
async function uploadToSlot(slot: string, file: File): Promise<string> {
  if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) throw new Error('Use a JPG, PNG, WebP or AVIF image.')
  const res = await fetch(`/__slot-upload?slot=${encodeURIComponent(slot)}`, { method: 'POST', headers: { 'Content-Type': file.type }, body: file })
  if (!res.ok) throw new Error(await res.text())
  return ((await res.json()) as { saved: string }).saved
}

const gallerySlot = (file: File) =>
  `gallery/${file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || `image-${Date.now()}`}`

/**
 * Local editing helper, rendered only by `npm run dev` (never in the built site):
 * drag an image onto the wrapped area, or use the button to pick one.
 */
export function SlotDrop({ slot, label, children, className = '' }: { slot: string | ((f: File) => string); label: string; children?: ReactNode; className?: string }) {
  const [over, setOver] = useState(false)
  const [msg, setMsg] = useState('')
  const input = useRef<HTMLInputElement>(null)
  if (!isDev) return <>{children}</>

  const save = async (files: FileList | null) => {
    if (!files?.length) return
    try {
      for (const f of Array.from(files)) {
        const saved = await uploadToSlot(typeof slot === 'function' ? slot(f) : slot, f)
        setMsg(`Saved ${saved}`)
        if (typeof slot === 'string') break
      }
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Upload failed')
    }
  }

  return (
    <div
      className={`slot-drop${over ? ' is-over' : ''} ${className}`}
      onDragOver={e => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setOver(true) } }}
      onDragLeave={() => setOver(false)}
      onDrop={e => { e.preventDefault(); setOver(false); void save(e.dataTransfer.files) }}
    >
      {children}
      <div className="slot-drop-bar">
        <button type="button" className="slot-drop-btn" onClick={() => input.current?.click()}>
          <ImagePlus aria-hidden size={14} /> {label}
        </button>
        {msg && <span className="slot-drop-msg" role="status">{msg}</span>}
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple={typeof slot !== 'string'} hidden onChange={e => { void save(e.target.files); e.target.value = '' }} />
      {over && <div className="slot-drop-hint" aria-hidden="true">Drop to save</div>}
    </div>
  )
}

export const GalleryDrop = () => <SlotDrop slot={gallerySlot} label="Add gallery images (or drop here)" className="gallery-drop" />

/** Original placeholder art: a hooded figure with glowing eyes (not any specific character). */
export function Silhouette({ tone = 'cyan' }: { tone?: 'cyan' | 'purple' }) {
  const glow = tone === 'purple' ? '#c4b5fd' : '#7de6ff'
  return (
    <svg viewBox="0 0 200 200" className="silhouette" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`sg-${tone}`} cx="50%" cy="35%" r="70%">
          <stop offset="0" stopColor={tone === 'purple' ? '#3b1f8f' : '#16306b'} />
          <stop offset="1" stopColor="#05050f" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#sg-${tone})`} />
      <path d="M100 38c-26 0-42 22-42 48 0 14 5 26 12 34-26 10-44 32-50 80h160c-6-48-24-70-50-80 7-8 12-20 12-34 0-26-16-48-42-48z" fill="#020208" />
      <circle cx="88" cy="88" r="3.5" fill={glow} />
      <circle cx="112" cy="88" r="3.5" fill={glow} />
      <circle cx="88" cy="88" r="9" fill={glow} opacity=".25" />
      <circle cx="112" cy="88" r="9" fill={glow} opacity=".25" />
    </svg>
  )
}

interface SlotProps {
  slot: string
  alt: string
  ratio?: string
  tone?: 'cyan' | 'purple'
  className?: string
  /** Shown when no image file exists for this slot. */
  fallback?: ReactNode
}

/** Shows `src/images/<slot>.*` if present, otherwise the original fallback art. */
export function ImageSlot({ slot, alt, ratio = '4 / 3', tone = 'cyan', className = '', fallback }: SlotProps) {
  const url = imageFor(slot)
  return (
    <SlotDrop slot={slot} label={url ? 'Replace image' : 'Add image'}>
      <figure className={`slot ${className}`} style={{ aspectRatio: ratio }}>
        {url ? (
          <img src={url} alt={alt} loading="lazy" decoding="async" />
        ) : (
          fallback ?? <Silhouette tone={tone} />
        )}
      </figure>
    </SlotDrop>
  )
}

/** Grid of everything in src/images/gallery, with a full-size viewer. Hidden on a published site when empty. */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const items = [...galleryImages, ...stockGallery.map(s => ({ url: s.url, caption: s.caption, credit: creditLine(s), source: s.source }))]

  const current = open !== null ? items[open] : null
  const step = (d: number) => setOpen(i => (i === null ? i : (i + d + items.length) % items.length))

  return (
    <>
      {isDev && <GalleryDrop />}
      <ul className="gallery">
        {items.map((g, i) => (
          <li key={g.url}>
            <button className="gallery-item" onClick={() => setOpen(i)} aria-label={`View ${g.caption || `image ${i + 1}`} full size`}>
              <img src={g.url} alt="" loading="lazy" decoding="async" />
              {g.caption && <span className="gallery-cap">{g.caption}{g.credit && <small>{g.credit}</small>}</span>}
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Image viewer"
        onClose={() => setOpen(null)}
        onClick={e => { if (e.target === e.currentTarget) setOpen(null) }}
        onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      >
        {current && (
          <figure>
            <img src={current.url} alt={current.caption || 'Gallery image'} />
            <figcaption>
              <span>
                {current.caption}
                {current.credit && <> · <a href={current.source} target="_blank" rel="noreferrer">{current.credit}</a></>}
              </span>
              <span className="viewer-count">{(open ?? 0) + 1} / {items.length}</span>
            </figcaption>
          </figure>
        )}
        <div className="viewer-nav">
          <button className="btn btn-sm btn-ghost" onClick={() => step(-1)}>Previous</button>
          <button className="btn btn-sm btn-ghost" onClick={() => step(1)}>Next</button>
          <button className="btn btn-sm" onClick={() => setOpen(null)}><X aria-hidden size={16} /> Close</button>
        </div>
      </dialog>
    </>
  )
}
