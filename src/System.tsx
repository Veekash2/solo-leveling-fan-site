import { useEffect, useState } from 'react'
import { Check, Plus, RotateCcw, SunMedium } from 'lucide-react'
import { quest, statNames, type StatName } from './data'

interface State {
  level: number
  points: number
  stats: Record<StatName, number>
  progress: Record<string, number>
  rewarded: boolean
}

const KEY = 'solo-leveling-fan:system'
const fresh = (): State => ({
  level: 1,
  points: 0,
  stats: { STR: 10, AGI: 10, PER: 10, VIT: 10, INT: 10 },
  progress: Object.fromEntries(quest.map(q => [q.id, 0])),
  rewarded: false,
})

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...fresh(), ...JSON.parse(raw) } : fresh()
  } catch {
    return fresh()
  }
}

/** The fan-made "System" status window: finish the daily quest to level up, then spend points. */
export default function System() {
  const [s, setS] = useState<State>(load)
  const [notice, setNotice] = useState('')

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(s)) }, [s])

  // Rewards from other features (dungeon raids, focus quests) arrive as 'sl:reward' events.
  useEffect(() => {
    const onReward = (e: Event) => {
      const { points = 0, reason = 'Reward' } = (e as CustomEvent<{ points?: number; reason?: string }>).detail ?? {}
      setS(prev => ({ ...prev, points: prev.points + points }))
      setNotice(`${reason}. +${points} ability point${points === 1 ? '' : 's'}.`)
    }
    window.addEventListener('sl:reward', onReward)
    return () => window.removeEventListener('sl:reward', onReward)
  }, [])

  const done = quest.every(q => s.progress[q.id] >= q.goal)

  const train = (id: string, step: number, goal: number) => {
    setS(prev => {
      const progress = { ...prev.progress, [id]: Math.min(goal, (prev.progress[id] ?? 0) + step) }
      const complete = quest.every(q => progress[q.id] >= q.goal)
      if (complete && !prev.rewarded) {
        setNotice(`Daily quest complete. Level up! You are now level ${prev.level + 1}. +3 ability points.`)
        return { ...prev, progress, rewarded: true, level: prev.level + 1, points: prev.points + 3 }
      }
      return { ...prev, progress }
    })
  }

  const spend = (stat: StatName) =>
    setS(prev => (prev.points > 0 ? { ...prev, points: prev.points - 1, stats: { ...prev.stats, [stat]: prev.stats[stat] + 1 } } : prev))

  const newDay = () => {
    setS(prev => ({ ...prev, progress: fresh().progress, rewarded: false }))
    setNotice('A new day has begun. The daily quest has been reset.')
  }

  const reset = () => {
    setS(fresh())
    setNotice('Player data reset to level 1.')
  }

  const hp = 100 + s.stats.VIT * 10
  const mp = 10 + s.stats.INT * 10

  return (
    <div className="system-grid">
      <article className="window" aria-labelledby="status-title">
        <header className="window-head">
          <span className="blink" aria-hidden="true" />
          <h3 id="status-title">Status</h3>
        </header>
        <dl className="status-top">
          <div><dt>Name</dt><dd>You</dd></div>
          <div><dt>Level</dt><dd className="big">{s.level}</dd></div>
          <div><dt>Job</dt><dd>{s.level >= 10 ? 'Shadow apprentice' : 'None'}</dd></div>
          <div><dt>Title</dt><dd>{s.level >= 5 ? 'Persistent one' : 'Newbie player'}</dd></div>
        </dl>
        <div className="meters">
          <Meter label="HP" value={hp} max={hp} tone="hp" />
          <Meter label="MP" value={mp} max={mp} tone="mp" />
        </div>
        <p className="points">Available ability points: <strong>{s.points}</strong></p>
        <ul className="stats">
          {statNames.map(n => (
            <li key={n}>
              <span className="stat-name">{n}</span>
              <span className="stat-val">{s.stats[n]}</span>
              <button className="icon-btn" onClick={() => spend(n)} disabled={s.points === 0} aria-label={`Add a point to ${n}`}>
                <Plus aria-hidden size={18} />
              </button>
            </li>
          ))}
        </ul>
      </article>

      <article className="window quest" aria-labelledby="quest-title">
        <header className="window-head">
          <span className="blink" aria-hidden="true" />
          <h3 id="quest-title">Daily Quest</h3>
        </header>
        <p className="quest-sub">Preparing to become powerful</p>
        <ul className="tasks">
          {quest.map(q => {
            const v = s.progress[q.id] ?? 0
            const complete = v >= q.goal
            return (
              <li key={q.id} className={complete ? 'complete' : ''}>
                <div className="task-row">
                  <span>{q.label}</span>
                  <span className="task-count">[{v}{q.unit && ` ${q.unit}`} / {q.goal}{q.unit && ` ${q.unit}`}]</span>
                </div>
                <div className="task-bar" aria-hidden="true"><span style={{ width: `${(v / q.goal) * 100}%` }} /></div>
                <button className="btn btn-sm" onClick={() => train(q.id, q.step, q.goal)} disabled={complete}>
                  {complete ? <><Check aria-hidden size={16} /> Done</> : <>+{q.step}{q.unit && ` ${q.unit}`}</>}
                </button>
              </li>
            )
          })}
        </ul>
        <p className={done ? 'quest-state ok' : 'quest-state'}>
          {done ? 'Quest complete. Reward received.' : 'Warning: skipping the daily quest has consequences.'}
        </p>
        <div className="quest-actions">
          <button className="btn btn-sm" onClick={newDay}><SunMedium aria-hidden size={16} /> Next day</button>
          <button className="btn btn-sm btn-ghost" onClick={reset}><RotateCcw aria-hidden size={16} /> Reset</button>
        </div>
      </article>

      <p className="toast" role="status" aria-live="polite">{notice}</p>
    </div>
  )
}

function Meter({ label, value, max, tone }: { label: string; value: number; max: number; tone: 'hp' | 'mp' }) {
  return (
    <div className="meter">
      <span>{label}</span>
      <span className={`meter-track ${tone}`}><span style={{ width: `${(value / max) * 100}%` }} /></span>
      <span className="meter-num">{value}/{max}</span>
    </div>
  )
}
