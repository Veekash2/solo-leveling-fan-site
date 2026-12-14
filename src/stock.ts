import credits from './stock/credits.json'

/** Free-licensed photos (CC0 / CC BY) from Wikimedia Commons and StockSnap, credited in the footer. */
const urls = import.meta.glob('./stock/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

export interface StockPhoto {
  id: string
  url: string
  caption: string
  title: string
  author: string
  license: string
  licenseUrl: string
  source: string
}

export const stock: StockPhoto[] = credits.map(c => ({ ...c, url: urls[`./stock/${c.file}`] }))
export const stockById = (id: string) => stock.find(s => s.id === id)
export const stockGallery = stock.filter(s => s.id.startsWith('g-'))

/** One background per gate rank. */
export const rankPhoto: Record<string, string | undefined> = {
  E: stockById('e-forest')?.url,
  D: stockById('d-cave')?.url,
  C: stockById('c-ruins')?.url,
  B: stockById('b-icecave')?.url,
  A: stockById('a-storm')?.url,
  S: stockById('s-lava')?.url,
}

export const creditLine = (s: StockPhoto) => `${s.author} · ${s.license}`

