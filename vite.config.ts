import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { mkdirSync, readdirSync, renameSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'

const IMAGES = resolve(__dirname, 'src/images')
const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/avif': 'avif' }
const SLOT = /^(hero|hunters\/[a-z]+|shadows\/[a-z]+|gallery\/[a-z0-9][a-z0-9-]{0,60})$/
const MAX = 15 * 1024 * 1024

/**
 * Dev-only endpoint behind the drag-and-drop image slots: POST /__slot-upload?slot=hunters/jinwoo
 * with the raw image as the body saves it to src/images/<slot>.<ext>. Not part of the built site.
 * An older file in the same slot is renamed to <name>.<ext>.replaced-<time>, never deleted.
 */
function slotUpload(): Plugin {
  return {
    name: 'slot-upload',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__slot-upload', (req, res) => {
        const fail = (code: number, msg: string) => { res.statusCode = code; res.end(msg) }
        if (req.method !== 'POST') return fail(405, 'POST only')
        const slot = new URL(req.url ?? '', 'http://x').searchParams.get('slot') ?? ''
        const ext = EXT[(req.headers['content-type'] ?? '').split(';')[0]]
        if (!SLOT.test(slot)) return fail(400, 'Bad slot name')
        if (!ext) return fail(415, 'Use a JPG, PNG, WebP or AVIF image')
        const chunks: Buffer[] = []
        let size = 0
        req.on('data', (c: Buffer) => {
          size += c.length
          if (size > MAX) { fail(413, 'Image is larger than 15 MB'); req.destroy() } else chunks.push(c)
        })
        req.on('end', () => {
          if (res.writableEnded) return
          const target = join(IMAGES, `${slot}.${ext}`)
          const dir = dirname(target)
          const base = slot.split('/').pop()!
          mkdirSync(dir, { recursive: true })
          const stamp = Date.now()
          for (const f of readdirSync(dir)) {
            if (/\.(jpe?g|png|webp|avif)$/i.test(f) && f.replace(/\.[^.]+$/, '').toLowerCase() === base) {
              renameSync(join(dir, f), join(dir, `${f}.replaced-${stamp}`))
            }
          }
          writeFileSync(target, Buffer.concat(chunks))
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ saved: `src/images/${slot}.${ext}` }))
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), slotUpload()],
  // Relative asset paths so the build works on GitHub Pages under /solo-leveling-fan-site/
  base: './',
})
