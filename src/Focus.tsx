import { useCallback, useEffect, useState } from 'react'
import { Flag, Play, Timer } from 'lucide-react'
import { shadows } from './data'
import { ShadowArt } from './art'

/*
 * Shadow focus quest: a gamified focus timer.
 * Mechanics ported from shadow-focus-quest by sonnymay (MIT License,
 * https://github.com/sonnymay/shadow-focus-quest): session lengths and XP rewards,
 * level * 1000 XP per level, leaving the tab fails the session, and a soldier unlocks
 * every 5 levels. Rewritten for this site; soldiers use the site's original silhouette art.
 */

const DURATIONS = [
  { label: '10 min', secs: 10 * 60, xp: 100 },
  { label: '25 min', secs: 25 * 60, xp: 300 },
  { label: '50 min', secs: 50 * 60, xp: 700 },
  { label: '90 min', secs: 90 * 60, xp: 1500 },
]

const KEY = 'solo-leveling-fan:focus'

interface FocusState {
  level: number
  xp: number
  sessions: number
  active: string // soldier name
  run: { endsAt: number; secs: number; xp: number } | null
}

type Outcome = { kind: 'success'; xp: number; levels: number } | { kind: 'fail'; why: string } | null

const fresh = (): FocusState => ({ level: 1, xp: 0, sessions: 0, active: shadows[0].name, run: null })

const unlockLevel = (i: number) => i * 5 + 1
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

export default function Focus() {
  // A session still marked as running on load means the page was closed or reloaded: it failed.
  const [init] = useState(() => {
    try {
      const saved = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } as FocusState
      if (saved.run) return { state: { ...saved, run: null }, outcome: { kind: 'fail', why: 'The page was closed during your last session.' } as Outcome }
      return { state: saved, outcome: null as Outcome }
    } catch {
      return { state: fresh(), outcome: null as Outcome }
    }
  })
  const [f, setF] = useState<FocusState>(init.state)
  const [outcome, setOutcome] = useState<Outcome>(init.outcome)
  const [choice, setChoice] = useState(1)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(f)) }, [f])

  const remaining = f.run ? Math.max(0, Math.ceil((f.run.endsAt - now) / 1000)) : DURATIONS[choice].secs

  // Side effects (outcome, reward) stay outside the state updater, which React may run twice.
  const complete = useCallback(() => {
    if (!f.run) return
    let { level, xp } = f
    xp += f.run.xp
    let levels = 0
    while (xp >= level * 1000) { xp -= level * 1000; level += 1; levels += 1 }
    setF({ ...f, level, xp, sessions: f.sessions + 1, run: null })
    setOutcome({ kind: 'success', xp: f.run.xp, levels })
    if (levels > 0) {
      window.dispatchEvent(new CustomEvent('sl:reward', { detail: { points: levels, reason: `Focus level ${level} reached` } }))
    }
  }, [f])

  const fail = useCallback((why: string) => {
    setF(prev => (prev.run ? { ...prev, run: null } : prev))
    setOutcome({ kind: 'fail', why })
  }, [])

  // Tick while running.
  useEffect(() => {
    if (!f.run) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [f.run])

  useEffect(() => {
    if (f.run && remaining === 0) complete()
  }, [f.run, remaining, complete])

  // Leaving the tab breaks focus (Page Visibility API).
  useEffect(() => {
    if (!f.run) return
    const onVis = () => { if (document.hidden) fail('You left the tab, so the shadows lost focus.') }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [f.run, fail])

  const start = () => {
    const d = DURATIONS[choice]
    setOutcome(null)
    setNow(Date.now())
    setF(prev => ({ ...prev, run: { endsAt: Date.now() + d.secs * 1000, secs: d.secs, xp: d.xp } }))
  }

  const activeIdx = Math.max(0, shadows.findIndex(s => s.name === f.active))
  const active = shadows[activeIdx]
  const need = f.level * 1000
  const progress = f.run ? 1 - remaining / f.run.secs : 0
  const unlockedCount = shadows.filter((_, i) => f.level >= unlockLevel(i)).length

  return (
    <div className="focus-grid">
      <article className="window focus-main" aria-labelledby="focus-title">
        <header className="window-head">
          <span className="blink" aria-hidden="true" />
          <h3 id="focus-title">Focus quest</h3>
        </header>

        <div className="focus-level">
          <span>Focus Lv. <strong>{f.level}</strong></span>
          <div className="bar" role="meter" aria-label="Experience to next focus level" aria-valuemin={0} aria-valuemax={need} aria-valuenow={f.xp}>
            <span style={{ width: `${(f.xp / need) * 100}%` }} />
          </div>
          <span className="muted small">{f.xp} / {need} XP</span>
        </div>

        <div className={`focus-ring${f.run ? ' is-running' : ''}`} style={{ ['--p' as string]: progress }}>
          <div className="focus-art"><ShadowArt kind={active.kind} id={`focus-${active.name.toLowerCase()}`} /></div>
          <div className="focus-time" aria-live="off">{fmt(remaining)}</div>
        </div>
        <p className="focus-name">{active.name} <span className="muted small">· {active.role}</span></p>

        {!f.run ? (
          <>
            <div className="chips focus-durations" role="radiogroup" aria-label="Session length">
              {DURATIONS.map((d, i) => (
                <button key={d.label} className="btn btn-sm btn-ghost" role="radio" aria-checked={choice === i} aria-pressed={choice === i} onClick={() => setChoice(i)}>
                  {d.label} · +{d.xp} XP
                </button>
              ))}
            </div>
            <button className="btn" onClick={start}><Play aria-hidden size={18} /> Start focus</button>
          </>
        ) : (
          <>
            <p className="muted small"><Timer aria-hidden size={14} /> Stay on this tab. Switching away fails the session.</p>
            <button className="btn btn-danger" onClick={() => fail('You gave up early.')}><Flag aria-hidden size={18} /> Give up</button>
          </>
        )}

        {outcome && (
          <p className={`focus-outcome ${outcome.kind}`} role="status">
            {outcome.kind === 'success'
              ? `Quest complete: +${outcome.xp} XP.${outcome.levels > 0 ? ` Focus level up! +${outcome.levels} ability point${outcome.levels > 1 ? 's' : ''} sent to your Status window.` : ''}`
              : `Quest failed. ${outcome.why}`}
          </p>
        )}
      </article>

      <article className="window" aria-labelledby="army-title">
        <header className="window-head">
          <span className="blink" aria-hidden="true" />
          <h3 id="army-title">Shadow army</h3>
        </header>
        <p className="muted small">{unlockedCount} / {shadows.length} awakened · {f.sessions} session{f.sessions === 1 ? '' : 's'} completed</p>
        <ul className="focus-army">
          {shadows.map((s, i) => {
            const open = f.level >= unlockLevel(i)
            return (
              <li key={s.name}>
                <button
                  className={`focus-soldier${f.active === s.name ? ' is-active' : ''}`}
                  disabled={!open || !!f.run}
                  aria-pressed={f.active === s.name}
                  onClick={() => setF(prev => ({ ...prev, active: s.name }))}
                >
                  <span className={`focus-thumb${open ? '' : ' is-locked'}`}><ShadowArt kind={s.kind} id={`army-${s.name.toLowerCase()}`} /></span>
                  <span className="focus-soldier-text">
                    <strong>{open ? s.name : '???'}</strong>
                    <span className="muted small">{open ? s.role : `Unlocks at focus Lv. ${unlockLevel(i)}`}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <p className="credit">
          Focus mechanics adapted from{' '}
          <a href="https://github.com/sonnymay/shadow-focus-quest" target="_blank" rel="noreferrer">shadow-focus-quest</a> (MIT).
        </p>
      </article>
    </div>
  )
}
