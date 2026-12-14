import { useEffect, useRef, useState } from 'react'
import { DoorOpen, Radar, RefreshCw, Swords, X } from 'lucide-react'
import { RankScene } from './scenes'

/*
 * Gate scanner and dungeon raid.
 * Idea and flow ported from Mobile-Dungeons by Gonçalo Pinto (MIT License,
 * https://github.com/GoncaloP0710/Mobile-Dungeons): scan for a gate, rank it from a
 * magnetic-field reading (0–200 µT in six bands, E to S), then enter it to see likely
 * monsters from the D&D 5e API and the light level inside. Rewritten for the web in React.
 * Monster data: D&D 5e SRD 5.1 (CC-BY-4.0) via https://www.dnd5eapi.co.
 */

type GateRank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S'
const RANKS: GateRank[] = ['E', 'D', 'C', 'B', 'A', 'S']

/** Same bands and gradient colours as the original app. */
const rankInfo: Record<GateRank, { from: string; to: string; cr: string }> = {
  E: { from: '#808080', to: '#B0C4DE', cr: '0,0.125,0.25,0.5,1' },
  D: { from: '#1E90FF', to: '#808080', cr: '1,2,3' },
  C: { from: '#32CD32', to: '#1E90FF', cr: '3,4,5,6' },
  B: { from: '#FFD700', to: '#32CD32', cr: '6,7,8,9,10' },
  A: { from: '#FFA500', to: '#FFD700', cr: '10,11,12,13,14,15,16' },
  S: { from: '#FFD700', to: '#FF4500', cr: '17,18,19,20,21,22,23,24,30' },
}

const rankFromField = (uT: number): GateRank => RANKS[Math.min(5, Math.max(0, Math.floor(Math.min(uT, 199.9) / (200 / 6))))]

interface Gate {
  id: string
  rank: GateRank
  reading: number
  source: 'sensor' | 'simulated'
  angle: number
  dist: number
  cleared: boolean
}

interface Monster {
  index: string
  name: string
  size: string
  type: string
  hp: number
  maxHp: number
  ac: number
  cr: number
}

const GATES_KEY = 'solo-leveling-fan:gates'
const SYSTEM_KEY = 'solo-leveling-fan:system'

function loadGates(): Gate[] {
  try {
    return JSON.parse(localStorage.getItem(GATES_KEY) ?? '[]') as Gate[]
  } catch {
    return []
  }
}

/** Player STR from the System window, used for attack damage. */
function playerStr(): number {
  try {
    return (JSON.parse(localStorage.getItem(SYSTEM_KEY) ?? '{}').stats?.STR as number) ?? 10
  } catch {
    return 10
  }
}

// ---------- sensors (Generic Sensor API where available, otherwise simulated) ----------

interface SensorLike extends EventTarget {
  start(): void
  stop(): void
  x?: number
  y?: number
  z?: number
  illuminance?: number
}
type SensorCtor = new (opts: { frequency: number }) => SensorLike

function readSensor(name: 'Magnetometer' | 'AmbientLightSensor', pick: (s: SensorLike) => number): Promise<number | null> {
  const Ctor = (window as unknown as Record<string, SensorCtor | undefined>)[name]
  if (!Ctor) return Promise.resolve(null)
  return new Promise(resolve => {
    let s: SensorLike
    const finish = (v: number | null) => {
      clearTimeout(timer)
      try { s?.stop() } catch { /* ignore */ }
      resolve(v)
    }
    const timer = setTimeout(() => finish(null), 1500)
    try {
      s = new Ctor({ frequency: 5 })
      s.addEventListener('reading', () => finish(pick(s)))
      s.addEventListener('error', () => finish(null))
      s.start()
    } catch {
      finish(null)
    }
  })
}

const readMagnetic = () => readSensor('Magnetometer', s => Math.hypot(s.x ?? 0, s.y ?? 0, s.z ?? 0))
const readLight = () => readSensor('AmbientLightSensor', s => s.illuminance ?? 0)

/** Original rule: too dark or blinding light is dangerous. */
const dangerousLux = (lux: number) => lux > 10000 || lux < 25.5

// ---------- monsters ----------

const API = 'https://www.dnd5eapi.co/api/2014/monsters'

async function fetchMonsters(rank: GateRank, signal: AbortSignal): Promise<Monster[]> {
  const list = await fetch(`${API}?challenge_rating=${rankInfo[rank].cr}`, { signal }).then(r => {
    if (!r.ok) throw new Error(String(r.status))
    return r.json() as Promise<{ results: { index: string }[] }>
  })
  const picks = [...list.results].sort(() => Math.random() - 0.5).slice(0, 5)
  const details = await Promise.all(
    picks.map(p =>
      fetch(`${API}/${p.index}`, { signal }).then(r => r.json() as Promise<{
        index: string; name: string; size: string; type: string; hit_points: number
        armor_class?: { value: number }[]; challenge_rating: number
      }>),
    ),
  )
  return details.map(d => ({
    index: d.index,
    name: d.name,
    size: d.size,
    type: d.type,
    hp: d.hit_points,
    maxHp: d.hit_points,
    ac: d.armor_class?.[0]?.value ?? 10,
    cr: d.challenge_rating,
  }))
}

const fmtCr = (cr: number) => (cr === 0.125 ? '1/8' : cr === 0.25 ? '1/4' : cr === 0.5 ? '1/2' : String(cr))

function RankText({ rank, size = 'lg' }: { rank: GateRank; size?: 'lg' | 'sm' }) {
  const { from, to } = rankInfo[rank]
  return (
    <span className={`gate-rank gate-rank-${size}`} style={{ backgroundImage: `linear-gradient(90deg, ${from}, ${to})` }}>
      {rank}-rank
    </span>
  )
}

// ---------- component ----------

export default function Dungeon() {
  const [gates, setGates] = useState<Gate[]>(loadGates)
  const [selected, setSelected] = useState<string | null>(null)
  const [scanning, setScanning] = useState(false)
  const [dots, setDots] = useState(0)
  const [inside, setInside] = useState(false)
  const [monsters, setMonsters] = useState<Monster[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lux, setLux] = useState<{ value: number; source: 'sensor' | 'simulated' } | null>(null)
  const [log, setLog] = useState('')
  const [reload, setReload] = useState(0)
  const strRef = useRef(10)

  useEffect(() => { localStorage.setItem(GATES_KEY, JSON.stringify(gates)) }, [gates])

  const gate = gates.find(g => g.id === selected) ?? null

  // "Scanning" for 5 seconds with cycling dots, as in the original.
  const scan = async () => {
    setScanning(true)
    setDots(0)
    const tick = setInterval(() => setDots(d => (d + 1) % 5), 500)
    const [reading] = await Promise.all([readMagnetic(), new Promise(r => setTimeout(r, 5000))])
    clearInterval(tick)
    const source = reading === null ? 'simulated' : 'sensor'
    const value = reading ?? Math.random() * 200
    const g: Gate = {
      id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      rank: rankFromField(value),
      reading: Math.round(value * 10) / 10,
      source,
      angle: Math.random() * Math.PI * 2,
      dist: 0.3 + Math.random() * 0.6,
      cleared: false,
    }
    setGates(prev => [...prev, g])
    setSelected(g.id)
    setScanning(false)
    setLog('')
  }

  const closeGate = (id: string) => {
    setGates(prev => prev.filter(g => g.id !== id))
    setSelected(null)
    setInside(false)
  }

  const enter = async () => {
    if (!gate) return
    strRef.current = playerStr()
    setInside(true)
    setLog('')
    const l = await readLight()
    setLux(l === null ? { value: Math.round(Math.exp(Math.random() * Math.log(20000))), source: 'simulated' } : { value: Math.round(l), source: 'sensor' })
  }

  // Load monsters whenever we enter a gate (or retry).
  useEffect(() => {
    if (!inside || !gate) return
    const ctrl = new AbortController()
    setLoading(true)
    setError('')
    setMonsters([])
    fetchMonsters(gate.rank, ctrl.signal)
      .then(setMonsters)
      .catch(e => { if (!ctrl.signal.aborted) setError(`Could not reach the monster archive (${e instanceof Error ? e.message : 'network error'}).`) })
      .finally(() => { if (!ctrl.signal.aborted) setLoading(false) })
    return () => ctrl.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inside, gate?.id, reload])

  // Side effects (log, reward) stay outside state updaters, which React may run twice.
  const attack = (index: string) => {
    if (!gate || gate.cleared) return
    const target = monsters.find(m => m.index === index)
    if (!target || target.hp <= 0) return
    const dmg = Math.floor(Math.random() * 10) + 4 + Math.floor(strRef.current / 2)
    const hp = Math.max(0, target.hp - dmg)
    const next = monsters.map(m => (m.index === index ? { ...m, hp } : m))
    setMonsters(next)
    setLog(hp === 0 ? `${target.name} defeated.` : `You hit ${target.name} for ${dmg} damage.`)
    if (next.every(m => m.hp === 0)) {
      const points = RANKS.indexOf(gate.rank) + 1
      setGates(g => g.map(x => (x.id === gate.id ? { ...x, cleared: true } : x)))
      window.dispatchEvent(new CustomEvent('sl:reward', { detail: { points, reason: `${gate.rank}-rank dungeon cleared` } }))
      setLog(`Dungeon cleared! +${points} ability point${points > 1 ? 's' : ''} sent to your Status window.`)
    }
  }

  const leave = () => { setInside(false); setMonsters([]); setLux(null) }

  return (
    <div className="dungeon-grid">
      {/* Gate radar */}
      <article className="window" aria-labelledby="radar-title">
        <header className="window-head">
          <span className="blink" aria-hidden="true" />
          <h3 id="radar-title">Gate radar</h3>
        </header>
        <div className="radar" role="group" aria-label={`${gates.length} gate${gates.length === 1 ? '' : 's'} detected`}>
          <svg viewBox="-100 -100 200 200" aria-hidden="true" className="radar-bg">
            {[30, 60, 90].map(r => <circle key={r} r={r} />)}
            <line x1="-95" y1="0" x2="95" y2="0" />
            <line x1="0" y1="-95" x2="0" y2="95" />
            {scanning && <path className="radar-sweep" d="M0 0 L0 -92 A92 92 0 0 1 65 -65 Z" />}
          </svg>
          <span className="radar-you" aria-hidden="true" />
          {gates.map(g => {
            const left = 50 + Math.cos(g.angle) * g.dist * 45
            const top = 50 + Math.sin(g.angle) * g.dist * 45
            return (
              <button
                key={g.id}
                className={`radar-gate${selected === g.id ? ' is-selected' : ''}${g.cleared ? ' is-cleared' : ''}`}
                style={{ left: `${left}%`, top: `${top}%`, ['--gate' as string]: rankInfo[g.rank].to }}
                onClick={() => { setSelected(g.id); setInside(false) }}
                aria-label={`${g.rank}-rank gate${g.cleared ? ', cleared' : ''}`}
                aria-pressed={selected === g.id}
              >
                {g.rank}
              </button>
            )
          })}
        </div>
        <div className="radar-actions">
          <button className="btn" onClick={scan} disabled={scanning}>
            <Radar aria-hidden size={18} /> {scanning ? 'Scanning…' : 'Scan for gate'}
          </button>
          <span className="muted small">{gates.length} gate{gates.length === 1 ? '' : 's'} found</span>
        </div>
      </article>

      {/* Gate / dungeon panel */}
      <article
        className={`window gate-panel${gate && !scanning ? ' has-scene' : ''}`}
        aria-labelledby="gate-title"
        aria-live="polite"
      >
        {gate && !scanning && (
          <div className="gate-bg" aria-hidden="true">
            <RankScene rank={gate.rank} />
          </div>
        )}
        <header className="window-head">
          <span className="blink" aria-hidden="true" />
          <h3 id="gate-title">{inside ? 'Dungeon' : 'Gate'}</h3>
        </header>

        {scanning ? (
          <p className="scan-text">Scanning{'.'.repeat(dots)}</p>
        ) : !gate ? (
          <p className="muted">No gate selected. Scan for a gate, or pick one on the radar.</p>
        ) : !inside ? (
          <div className="gate-info">
            <RankText rank={gate.rank} />
            <dl className="gate-stats">
              <div><dt>Mana reading</dt><dd>{gate.reading} µT</dd></div>
              <div><dt>Source</dt><dd>{gate.source === 'sensor' ? 'Device magnetometer' : 'Simulated (no sensor)'}</dd></div>
              <div><dt>Reward</dt><dd>+{RANKS.indexOf(gate.rank) + 1} ability point{gate.rank === 'E' ? '' : 's'}</dd></div>
              <div><dt>Status</dt><dd>{gate.cleared ? 'Cleared' : 'Open'}</dd></div>
            </dl>
            <div className="gate-actions">
              <button className="btn" onClick={enter} disabled={gate.cleared}>
                <DoorOpen aria-hidden size={18} /> {gate.cleared ? 'Already cleared' : 'Enter gate'}
              </button>
              <button className="btn btn-danger" onClick={() => closeGate(gate.id)}>
                <X aria-hidden size={18} /> Close gate
              </button>
            </div>
          </div>
        ) : (
          <div className="dungeon">
            <div className="dungeon-head">
              <RankText rank={gate.rank} size="sm" />
              {lux && (
                <p className="small">
                  Light level:{' '}
                  <strong className={dangerousLux(lux.value) ? 'danger' : 'safe'}>
                    {lux.value.toLocaleString()} lx {dangerousLux(lux.value) ? '(dangerous)' : '(safe)'}
                  </strong>
                  {lux.source === 'simulated' && <span className="muted"> · simulated</span>}
                </p>
              )}
            </div>
            <h4 className="dungeon-sub">Most likely monsters</h4>
            {loading && <p className="scan-text small">Consulting the monster archive…</p>}
            {error && (
              <p className="muted">
                {error}{' '}
                <button className="btn btn-sm btn-ghost" onClick={() => setReload(n => n + 1)}><RefreshCw aria-hidden size={14} /> Retry</button>
              </p>
            )}
            <ul className="monsters">
              {monsters.map(m => (
                <li key={m.index} className={`monster${m.hp === 0 ? ' is-dead' : ''}`}>
                  <div className="monster-top">
                    <strong>{m.name}</strong>
                    <span className="muted small">CR {fmtCr(m.cr)} · AC {m.ac}</span>
                  </div>
                  <span className="muted small">{m.size} {m.type}</span>
                  <div className="bar" role="meter" aria-label={`${m.name} hit points`} aria-valuemin={0} aria-valuemax={m.maxHp} aria-valuenow={m.hp}>
                    <span style={{ width: `${(m.hp / m.maxHp) * 100}%` }} />
                  </div>
                  <div className="monster-foot">
                    <span className="small">HP {m.hp} / {m.maxHp}</span>
                    <button className="btn btn-sm" onClick={() => attack(m.index)} disabled={m.hp === 0}>
                      <Swords aria-hidden size={14} /> {m.hp === 0 ? 'Defeated' : 'Attack'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            {log && <p className="dungeon-log" role="status">{log}</p>}
            <div className="gate-actions">
              <button className="btn btn-ghost" onClick={leave}>Leave dungeon</button>
              {gate.cleared && <button className="btn btn-danger" onClick={() => closeGate(gate.id)}><X aria-hidden size={18} /> Close gate</button>}
            </div>
            <p className="credit">
              Monster data from the D&amp;D 5e SRD 5.1 (CC-BY-4.0) via dnd5eapi.co. Gate scanner idea from{' '}
              <a href="https://github.com/GoncaloP0710/Mobile-Dungeons" target="_blank" rel="noreferrer">Mobile-Dungeons</a> (MIT).
            </p>
          </div>
        )}
      </article>
    </div>
  )
}
