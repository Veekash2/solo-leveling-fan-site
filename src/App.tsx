import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowDown, Eye, EyeOff, Menu, X } from 'lucide-react'
import { arcs, facts, hunters, ranks, shadows, type Rank } from './data'
import System from './System'
import Dungeon from './Dungeon'
import Focus from './Focus'
import { Gallery, ImageSlot, SlotDrop, imageFor } from './images'
import { HunterArt, ShadowArt } from './art'
import { cardFocus, cardPhoto, stock, stockById } from './stock'
import './App.css'

const sections = [
  { id: 'system', label: 'System' },
  { id: 'dungeons', label: 'Dungeons' },
  { id: 'focus', label: 'Focus' },
  { id: 'hunters', label: 'Hunters' },
  { id: 'shadows', label: 'Shadows' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'story', label: 'Story' },
] as const

const stagger = (i: number) => ({ '--i': i }) as CSSProperties
const rankClass = (r: Rank) => `rank rank-${r.toLowerCase()}`

function Nav() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <header className="nav">
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark" aria-hidden="true" />
        <span>SOLO LEVELING</span>
      </a>
      <button
        className="menu-btn"
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(o => !o)}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <nav id="nav-links" className={open ? 'links open' : 'links'} aria-label="Sections">
        {sections.map(s => (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined} onClick={() => setOpen(false)}>
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" style={{ ['--hero-photo' as string]: `url(${stockById('hero-aurora')?.url})` }}>
      <div className="hero-copy">
        <p className="notice">
          <span className="notice-tag">Notification</span>
          <span className="typing">A gate has opened.</span>
        </p>
        <h1 id="hero-title">
          <span className="hero-ko" lang="ko">나 혼자만 레벨업</span>
          <span className="hero-en" data-text="SOLO LEVELING">SOLO LEVELING</span>
        </h1>
        <p className="lead">
          The weakest hunter in the world gets a second chance: a System only he can see, and the power to grow
          without limit. An unofficial fan site.
        </p>
        <div className="cta-row">
          <a className="btn" href="#system">Open the System</a>
          <a className="btn btn-ghost" href="#hunters">Meet the hunters</a>
        </div>
      </div>
      <div className="gate" aria-hidden="true">
        <div className="gate-ring" />
        <div className="gate-ring r2" />
        <SlotDrop slot="hero" label={imageFor('hero') ? 'Replace hero image' : 'Add hero image'} className="hero-drop">
          <div className="gate-core">
            {imageFor('hero') && <img src={imageFor('hero')} alt="" />}
          </div>
        </SlotDrop>
        <span className="arise">ARISE</span>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to about">
        <ArrowDown aria-hidden />
      </a>
    </section>
  )
}

function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="reveal">
        <p className="eyebrow">// Briefing</p>
        <h2 id="about-title">What is Solo Leveling?</h2>
        <p>
          Gates to monster-filled dungeons started opening around the world, and some people awakened as hunters
          to fight them. <em>Solo Leveling</em> follows Sung Jinwoo, the weakest of them all, after a near-death raid
          turns his life into something that looks a lot like a video game.
        </p>
        <p>
          It began as a Korean web novel by Chugong, became a hit webtoon illustrated by DUBU (Redice Studio), and was
          adapted into an anime by A-1 Pictures.
        </p>
      </div>
      <dl className="facts">
        {facts.map((f, i) => (
          <div className="fact reveal" style={stagger(i)} key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function SystemSection() {
  return (
    <section className="system" id="system" aria-labelledby="system-title">
      <p className="eyebrow">// You have become a player</p>
      <h2 id="system-title">The System</h2>
      <p className="section-lead">
        Try the daily quest yourself. Finish all four tasks to level up, then spend your ability points. Your
        progress is saved in this browser only.
      </p>
      <System />
    </section>
  )
}

/** Free-licensed photo for a card, falling back to the original SVG art. */
function CardPhoto({ id, art, tone = 'cyan' }: { id: string; art: React.ReactNode; tone?: 'cyan' | 'purple' }) {
  const p = cardPhoto(id)
  if (!p) return <>{art}</>
  return (
    <>
      <img className={`card-photo card-photo-${tone}`} src={p.url} alt="" loading="lazy" decoding="async" style={{ objectPosition: cardFocus[id] ?? '50% 50%' }} />
      <span className="card-photo-credit">{p.caption} · {p.author}, {p.license}</span>
    </>
  )
}

function DungeonSection() {
  return (
    <section className="dungeons" id="dungeons" aria-labelledby="dungeons-title">
      <p className="eyebrow">// A gate has opened</p>
      <h2 id="dungeons-title">Dungeons</h2>
      <p className="section-lead">
        Scan for a gate. Its rank comes from a magnetic-field reading: your phone&apos;s magnetometer if the browser
        allows it, otherwise a simulated one. Enter the gate, defeat every monster inside, and the System pays you
        ability points.
      </p>
      <Dungeon />
    </section>
  )
}

function FocusSection() {
  return (
    <section className="focus" id="focus" aria-labelledby="focus-title-h">
      <p className="eyebrow">// Train your mind</p>
      <h2 id="focus-title-h">Shadow Focus</h2>
      <p className="section-lead">
        A focus timer with stakes. Pick a session, stay on this tab until it ends, and earn XP. Every focus level
        awakens more of your shadow army and sends an ability point to your Status window. Leave the tab and the
        session fails.
      </p>
      <Focus />
    </section>
  )
}

function Ranks() {
  return (
    <section className="ranks" aria-labelledby="ranks-title">
      <p className="eyebrow">// Hunter Association records</p>
      <h2 id="ranks-title">Hunter Ranks</h2>
      <ol className="rank-list">
        {ranks.map((r, i) => (
          <li key={r.rank} className="reveal" style={stagger(i)}>
            <span className={rankClass(r.rank)}>{r.rank === 'National' ? 'N' : r.rank}</span>
            <div>
              <h3>{r.rank === 'National' ? 'National Level' : `${r.rank}-Rank`} <span className="rank-label">{r.label}</span></h3>
              <p>{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Hunters() {
  return (
    <section className="hunters" id="hunters" aria-labelledby="hunters-title">
      <p className="eyebrow">// Profiles</p>
      <h2 id="hunters-title">Hunters</h2>
      <ul className="cards">
        {hunters.map((h, i) => (
          <li className="card reveal" style={stagger(i)} key={h.id}>
            <ImageSlot slot={`hunters/${h.id}`} alt={h.name} ratio="16 / 10" fallback={<CardPhoto id={h.id} art={<HunterArt motif={h.motif} rank={h.rank} id={h.id} />} />} />
            <div className="card-top">
              <span className={rankClass(h.rank)} title={`${h.rank} rank`}>{h.rank === 'National' ? 'N' : h.rank}</span>
              <span className="korean" lang="ko">{h.korean}</span>
            </div>
            <h3>{h.name}</h3>
            <p className="title">{h.title}</p>
            <p className="meta">{h.affiliation} · {h.rank === 'National' ? 'National Level' : `${h.rank}-Rank`}</p>
            <p>{h.bio}</p>
            <ul className="chips" aria-label="Abilities">
              {h.skills.map(s => <li key={s}>{s}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Shadows() {
  return (
    <section className="shadows" id="shadows" aria-labelledby="shadows-title">
      <p className="eyebrow">// Arise</p>
      <h2 id="shadows-title">The Shadow Army</h2>
      <p className="section-lead">Defeated enemies, raised again as soldiers who serve their summoner.</p>
      <ul className="shadow-grid">
        {shadows.map((s, i) => (
          <li className="shadow reveal" style={stagger(i)} key={s.name}>
            <ImageSlot slot={`shadows/${s.name.toLowerCase()}`} alt={s.name} ratio="1 / 1" tone="purple" fallback={<CardPhoto id={s.name.toLowerCase()} tone="purple" art={<ShadowArt kind={s.kind} id={s.name.toLowerCase()} />} />} />
            <h3>{s.name}</h3>
            <p className="title">{s.role}</p>
            <p className="meta">Origin: {s.origin}</p>
            <p>{s.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function GallerySection() {
  return (
    <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
      <p className="eyebrow">// Archive</p>
      <h2 id="gallery-title">Gallery</h2>
      <p className="section-lead">Free-licensed photos of places that feel like gates and dungeons. Select one to view it full size.</p>
      <Gallery />
    </section>
  )
}

function Story() {
  const [spoilers, setSpoilers] = useState(false)
  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">// Quest log</p>
          <h2 id="story-title">The Story</h2>
        </div>
        <button className="btn btn-sm btn-ghost" aria-pressed={spoilers} onClick={() => setSpoilers(v => !v)}>
          {spoilers ? <EyeOff aria-hidden size={16} /> : <Eye aria-hidden size={16} />}
          {spoilers ? 'Hide spoilers' : 'Show spoilers'}
        </button>
      </div>
      <ol className="timeline">
        {arcs.map((a, i) => (
          <li key={a.title} className="reveal" style={stagger(i)}>
            <span className="step" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{a.title}</h3>
              {a.spoiler && !spoilers
                ? <p className="spoiler">[Locked] Spoiler hidden. Use &ldquo;Show spoilers&rdquo; to read it.</p>
                : <p>{a.text}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in'))
      return
    }
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target) }
      })
    }, { rootMargin: '0px 0px -10% 0px' })
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

export default function App() {
  useReveal()
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <SystemSection />
        <DungeonSection />
        <FocusSection />
        <Ranks />
        <Hunters />
        <Shadows />
        <GallerySection />
        <Story />
      </main>
      <footer className="footer">
        <p className="footer-big">ARISE</p>
        <p>
          Unofficial fan site, not affiliated with Chugong, DUBU, Redice Studio, D&amp;C Media, Kakao or the anime&apos;s
          producers. <em>Solo Leveling</em> and its characters belong to their owners. All text and artwork here are
          original fan creations, except the photos listed below, which are used under their free licenses.
        </p>
        <details className="credits">
          <summary>Photo credits</summary>
          <ul>
            {stock.map(s => (
              <li key={s.id}>
                <a href={s.source} target="_blank" rel="noreferrer">{s.title}</a> by {s.author},{' '}
                <a href={s.licenseUrl} target="_blank" rel="noreferrer">{s.license}</a>
              </li>
            ))}
          </ul>
        </details>
      </footer>
    </>
  )
}
