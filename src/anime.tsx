import type { ReactNode } from 'react'

/*
 * Animated anime-style card art, drawn in SVG for this fan site.
 * Each card shows its role (weapon, emblem, element or creature) in a cel-shaded style:
 * flat colour, one hard shadow shape, a white highlight and a thick ink outline.
 * These are original drawings, not depictions of the series' characters.
 * All motion is CSS and stops under prefers-reduced-motion.
 */

const INK = '#0a0a18'

export type HunterScene = 'daggers' | 'sword' | 'shield' | 'eagle' | 'flame' | 'peak'
export type ShadowScene = 'knight' | 'heavy' | 'beast' | 'mage' | 'insect'

const sceneColor: Record<HunterScene, { glow: string; tint: string }> = {
  daggers: { glow: '#a78bfa', tint: '#2a1a5e' },
  sword: { glow: '#fde68a', tint: '#4a3410' },
  shield: { glow: '#6ee7b7', tint: '#0d3b2e' },
  eagle: { glow: '#fbbf24', tint: '#4a2a08' },
  flame: { glow: '#fb923c', tint: '#4a1606' },
  peak: { glow: '#7dd3fc', tint: '#0c2a4a' },
}

/** Radial speed lines, the classic anime "impact" background. */
function SpeedLines({ cx, cy, color, count = 28 }: { cx: number; cy: number; color: string; count?: number }) {
  return (
    <g className="an-lines" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2
        const w = i % 3 === 0 ? 0.05 : 0.025
        const r = 260
        return (
          <path
            key={i}
            d={`M${cx} ${cy} L${cx + Math.cos(a - w) * r} ${cy + Math.sin(a - w) * r} L${cx + Math.cos(a + w) * r} ${cy + Math.sin(a + w) * r}Z`}
            fill={color}
            opacity={i % 2 ? 0.08 : 0.16}
          />
        )
      })}
    </g>
  )
}

/** Floating sparkles and mana motes. */
function Particles({ w, h, color, n = 9 }: { w: number; h: number; color: string; n?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = ((i * 37) % 100) / 100 * w
        const y = h * (0.55 + ((i * 53) % 40) / 100)
        const s = 2 + (i % 3)
        return (
          <path
            key={i}
            className="an-particle"
            style={{ animationDelay: `${(i * 0.7) % 5}s`, animationDuration: `${4 + (i % 4)}s` }}
            d={`M${x} ${y - s * 2}L${x + s * 0.6} ${y - s * 0.6}L${x + s * 2} ${y}L${x + s * 0.6} ${y + s * 0.6}L${x} ${y + s * 2}L${x - s * 0.6} ${y + s * 0.6}L${x - s * 2} ${y}L${x - s * 0.6} ${y - s * 0.6}Z`}
            fill={i % 3 === 0 ? '#ffffff' : color}
          />
        )
      })}
    </g>
  )
}

/** Four-point twinkle star. */
const Twinkle = ({ x, y, r = 8, delay = 0 }: { x: number; y: number; r?: number; delay?: number }) => (
  <path
    className="an-twinkle"
    style={{ animationDelay: `${delay}s`, transformOrigin: `${x}px ${y}px` }}
    d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`}
    fill="#fff"
  />
)

// ---------- hunter subjects (drawn around 0,0, roughly 180 units tall) ----------

function Dagger({ glow }: { glow: string }) {
  return (
    <g>
      <path className="an-glow" d="M0 -78C12 -56 14 -22 9 12L-9 12C-14 -22 -12 -56 0 -78Z" fill="none" stroke={glow} strokeWidth="10" opacity=".55" />
      <path d="M0 -78C12 -56 14 -22 9 12L-9 12C-14 -22 -12 -56 0 -78Z" fill="#d9dcf0" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M0 -78C12 -56 14 -22 9 12L0 12Z" fill="#8f94b8" />
      <path d="M-4 -52L-5 4" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <rect x="-24" y="12" width="48" height="9" rx="3" fill="#3b2b6b" stroke={INK} strokeWidth="3" />
      <rect x="-7" y="21" width="14" height="32" rx="3" fill="#251a47" stroke={INK} strokeWidth="3" />
      <path d="M-7 29h14M-7 37h14M-7 45h14" stroke={glow} strokeWidth="2" opacity=".8" />
      <circle cx="0" cy="60" r="7" fill={glow} stroke={INK} strokeWidth="3" />
    </g>
  )
}

function Sword({ glow }: { glow: string }) {
  return (
    <g>
      <path d="M0 -96L10 -80V30H-10V-80Z" fill="#e8ebf7" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M0 -96L10 -80V30H0Z" fill="#9aa1c4" />
      <path d="M-2 -74V22" stroke="#fff" strokeWidth="2.5" />
      <path d="M-38 30Q0 18 38 30L38 39Q0 28 -38 39Z" fill="#e0a72a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="-6" y="38" width="12" height="36" rx="3" fill="#5a2a10" stroke={INK} strokeWidth="3" />
      <circle cx="0" cy="80" r="8" fill="#e0a72a" stroke={INK} strokeWidth="3" />
      <circle cx="-2" cy="78" r="2.5" fill="#fff" />
      <path className="an-glow" d="M0 -96L10 -80V30H-10V-80Z" fill="none" stroke={glow} strokeWidth="6" opacity=".45" />
    </g>
  )
}

function Shield({ glow, id }: { glow: string; id: string }) {
  const d = 'M0 -74L58 -58V2C58 44 28 66 0 80C-28 66 -58 44 -58 2V-58Z'
  return (
    <g>
      <defs>
        <clipPath id={`clip-${id}`}><path d={d} /></clipPath>
      </defs>
      <path className="an-glow" d={d} fill="none" stroke={glow} strokeWidth="12" opacity=".4" />
      <path d={d} fill="#1f9d6b" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M0 -74L58 -58V2C58 44 28 66 0 80Z" fill="#167a53" />
      <path d={d} fill="none" stroke="#f2c14e" strokeWidth="7" transform="scale(.86)" />
      <path d="M-26 -10L0 14L26 -10" fill="none" stroke="#f2c14e" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-26 -10L0 14L26 -10" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" opacity=".5" />
      <g clipPath={`url(#clip-${id})`}>
        <rect className="an-sweep" x="-120" y="-90" width="26" height="190" fill="#fff" opacity=".45" transform="rotate(20)" />
      </g>
      <path d="M-40 -48L-40 -4" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
    </g>
  )
}

function Eagle({ glow }: { glow: string }) {
  return (
    <g transform="translate(-10 0)">
      {/* crest feathers */}
      <path d="M-62 -22L-96 -46L-70 -8L-104 -12L-66 8L-96 22L-58 24Z" fill="#6b3d14" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {/* head */}
      <path d="M-66 44C-74 -6 -44 -56 8 -56C44 -56 68 -38 76 -14L60 18C30 32 -8 46 -66 44Z" fill="#a9682a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M-66 44C-40 30 10 26 60 18L46 30C10 46 -30 52 -66 44Z" fill="#7a4518" />
      <path d="M-20 -46C10 -52 40 -44 58 -26" fill="none" stroke="#e8b46a" strokeWidth="4" strokeLinecap="round" />
      {/* beak */}
      <path d="M58 -24C82 -30 104 -16 106 6C106 18 98 28 88 30C92 20 88 12 80 12L60 18Z" fill="#f5c542" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M80 12C88 12 92 20 88 30C98 28 106 18 106 6C100 16 92 12 80 12Z" fill="#c98f1c" />
      <path d="M70 -20C82 -22 94 -16 98 -6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      {/* eye */}
      <g className="an-blink" style={{ transformOrigin: '30px -16px' }}>
        <path d="M8 -16C16 -30 44 -32 52 -18C44 -6 18 -4 8 -16Z" fill="#fff" stroke={INK} strokeWidth="3" />
        <circle cx="31" cy="-17" r="9" fill={glow} stroke={INK} strokeWidth="2" />
        <circle cx="32" cy="-17" r="4" fill={INK} />
        <circle cx="28" cy="-20" r="2.5" fill="#fff" />
      </g>
      <path d="M4 -26C20 -38 44 -36 56 -26" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle className="an-glow" cx="31" cy="-17" r="16" fill={glow} opacity=".25" />
    </g>
  )
}

function Flame() {
  return (
    <g>
      <g className="an-flicker" style={{ transformOrigin: '0px 70px' }}>
        <path d="M0 -92C20 -56 62 -40 56 10C52 52 26 72 0 72C-26 72 -52 52 -56 10C-60 -24 -34 -40 -24 -66C-18 -44 -10 -36 -2 -34C-8 -56 -6 -74 0 -92Z" fill="#ef4444" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      </g>
      <g className="an-flicker an-flicker-b" style={{ transformOrigin: '0px 70px' }}>
        <path d="M2 -60C16 -34 40 -20 36 14C34 44 18 60 0 60C-18 60 -36 46 -36 16C-36 -4 -22 -16 -14 -32C-10 -18 -4 -14 2 -12C-2 -30 -2 -44 2 -60Z" fill="#fb923c" />
      </g>
      <g className="an-flicker" style={{ transformOrigin: '0px 70px' }}>
        <path d="M2 -24C10 -8 22 4 20 24C18 42 10 50 0 50C-10 50 -20 42 -20 26C-20 12 -12 4 -6 -6C-4 2 0 4 4 4C2 -6 0 -14 2 -24Z" fill="#fde68a" />
      </g>
      <path d="M-30 -10C-34 10 -30 30 -20 42" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </g>
  )
}

function Peak() {
  return (
    <g>
      <path className="an-bolt" d="M18 -96L-6 -46L12 -44L-14 6L26 -54L8 -56L30 -96Z" fill="#fef9c3" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-110 84L-28 -30L0 4L30 -40L120 84Z" fill="#4b5a8a" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M30 -40L120 84L40 84L46 30L22 10Z" fill="#2f3a63" />
      <path d="M-28 -30L-10 -4L-22 6L-40 -12ZM30 -40L50 -12L38 -6L28 4L16 -12Z" fill="#eef2ff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M-120 84C-90 64 -60 70 -40 60C-20 50 0 62 20 56C50 48 80 60 120 52V90H-120Z" fill="#c7d2fe" opacity=".35" />
    </g>
  )
}

function hunterSubject(scene: HunterScene, glow: string, id: string): ReactNode {
  switch (scene) {
    case 'daggers':
      return (
        <g>
          <g transform="rotate(-32)"><Dagger glow={glow} /></g>
          <g transform="rotate(32)"><Dagger glow={glow} /></g>
        </g>
      )
    case 'sword':
      return (
        <g>
          <path className="an-slash" d="M-110 40Q-20 -120 110 -60" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <g transform="rotate(28)"><Sword glow={glow} /></g>
        </g>
      )
    case 'shield': return <Shield glow={glow} id={id} />
    case 'eagle': return <Eagle glow={glow} />
    case 'flame': return <Flame />
    case 'peak': return <Peak />
  }
}

/** 16:10 animated card art for a hunter. */
export function AnimeHunter({ scene, id }: { scene: HunterScene; id: string }) {
  const { glow, tint } = sceneColor[scene]
  return (
    <svg viewBox="0 0 320 200" className="art anime" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`ab-${id}`} cx="50%" cy="50%" r="70%">
          <stop offset="0" stopColor={glow} stopOpacity=".55" />
          <stop offset=".35" stopColor={tint} />
          <stop offset="1" stopColor="#05050f" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#ab-${id})`} />
      <SpeedLines cx={160} cy={100} color={glow} />
      <circle className="an-halo" cx="160" cy="100" r="72" fill="none" stroke={glow} strokeWidth="2" strokeDasharray="3 9" style={{ transformOrigin: '160px 100px' }} />
      <Particles w={320} h={200} color={glow} />
      <g transform="translate(160 104) scale(.9)">
        <g className="an-float">{hunterSubject(scene, glow, id)}</g>
      </g>
      <Twinkle x={250} y={44} delay={0.4} />
      <Twinkle x={72} y={150} r={6} delay={1.6} />
    </svg>
  )
}

// ---------- shadow creatures ----------

const SHADOW = '#1a1033'
const SHADOW_DARK = '#0e081f'
const RIM = '#8b6bff'

function Eyes({ x1, x2, y, r = 6, slant = 0 }: { x1: number; x2: number; y: number; r?: number; slant?: number }) {
  return (
    <g className="an-eyes" style={{ transformOrigin: `${(x1 + x2) / 2}px ${y}px` }}>
      <ellipse cx={x1} cy={y} rx={r * 2.2} ry={r * 1.4} fill="#c4b5fd" opacity=".35" />
      <ellipse cx={x2} cy={y} rx={r * 2.2} ry={r * 1.4} fill="#c4b5fd" opacity=".35" />
      <path d={`M${x1 - r * 1.4} ${y + slant}L${x1 + r * 1.4} ${y - slant}L${x1} ${y + r * 0.7}Z`} fill="#f5f3ff" />
      <path d={`M${x2 + r * 1.4} ${y + slant}L${x2 - r * 1.4} ${y - slant}L${x2} ${y + r * 0.7}Z`} fill="#f5f3ff" />
    </g>
  )
}

function shadowSubject(scene: ShadowScene): ReactNode {
  const body = { fill: SHADOW, stroke: RIM, strokeWidth: 2.5, strokeLinejoin: 'round' as const }
  switch (scene) {
    case 'knight':
      return (
        <g>
          <path d="M22 196C26 150 46 128 100 124C154 128 174 150 178 196Z" {...body} />
          <path d="M30 150C40 130 60 122 76 124L70 148Z M170 150C160 130 140 122 124 124L130 148Z" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2" />
          <path d="M60 64C60 34 78 18 100 18C122 18 140 34 140 64V112C140 124 122 132 100 132C78 132 60 124 60 112Z" {...body} />
          <path d="M100 18V132" stroke={RIM} strokeWidth="2" opacity=".6" />
          <path d="M64 74H136V88H64Z" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2" />
          <path d="M72 100H128M76 110H124" stroke={RIM} strokeWidth="2" opacity=".5" />
          <path d="M76 30C84 24 92 22 98 22" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".5" />
          <Eyes x1={84} x2={116} y={81} r={5} slant={2} />
        </g>
      )
    case 'heavy':
      return (
        <g>
          <path d="M10 196C12 140 40 110 100 106C160 110 188 140 190 196Z" {...body} />
          <path d="M8 132C8 104 30 92 54 96L62 140L14 150Z M192 132C192 104 170 92 146 96L138 140L186 150Z" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20 104L12 86L32 98Z M180 104L188 86L168 98Z" fill={RIM} opacity=".8" />
          <path d="M74 66C74 46 86 36 100 36C114 36 126 46 126 66V100H74Z" {...body} />
          <path d="M78 74H122V84H78Z" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2" />
          <path d="M70 150H130M64 166H136" stroke={RIM} strokeWidth="2" opacity=".5" />
          <Eyes x1={89} x2={111} y={79} r={4} slant={1.5} />
        </g>
      )
    case 'beast':
      return (
        <g>
          <circle cx="52" cy="58" r="20" {...body} />
          <circle cx="148" cy="58" r="20" {...body} />
          <circle cx="52" cy="58" r="9" fill={SHADOW_DARK} />
          <circle cx="148" cy="58" r="9" fill={SHADOW_DARK} />
          <path d="M30 120C30 74 60 50 100 50C140 50 170 74 170 120C170 160 140 190 100 190C60 190 30 160 30 120Z" {...body} />
          <path d="M70 140C70 122 84 114 100 114C116 114 130 122 130 140C130 162 116 172 100 172C84 172 70 162 70 140Z" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2" />
          <path d="M88 130C88 124 112 124 112 130C112 138 104 142 100 142C96 142 88 138 88 130Z" fill={RIM} />
          <path d="M100 142V154M90 158C96 162 104 162 110 158" stroke={RIM} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M60 80C70 66 84 60 96 58" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".45" />
          <Eyes x1={76} x2={124} y={100} r={5} slant={3} />
        </g>
      )
    case 'mage':
      return (
        <g>
          <path d="M40 74C30 56 32 40 44 30C46 48 54 58 66 64Z M160 74C170 56 168 40 156 30C154 48 146 58 134 64Z" {...body} />
          <path d="M44 110C44 70 68 48 100 48C132 48 156 70 156 110C156 150 132 180 100 180C68 180 44 150 44 110Z" {...body} />
          <path d="M70 130C70 116 84 110 100 110C116 110 130 116 130 130C130 146 116 156 100 156C84 156 70 146 70 130Z" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2" />
          <circle cx="88" cy="128" r="5" fill={RIM} />
          <circle cx="112" cy="128" r="5" fill={RIM} />
          <path d="M74 142C62 140 52 128 54 112C60 124 66 130 76 132Z M126 142C138 140 148 128 146 112C140 124 134 130 124 132Z" fill="#f5f3ff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M66 76C76 64 88 58 100 56" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".45" />
          <Eyes x1={80} x2={120} y={92} r={5} slant={3} />
        </g>
      )
    case 'insect':
      return (
        <g>
          <path d="M84 48C70 30 56 20 40 16M116 48C130 30 144 20 160 16" fill="none" stroke={RIM} strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="16" r="5" fill={RIM} />
          <circle cx="160" cy="16" r="5" fill={RIM} />
          <path d="M100 40C136 40 158 66 158 100C158 134 132 158 100 158C68 158 42 134 42 100C42 66 64 40 100 40Z" {...body} />
          <path d="M74 146C58 160 52 178 62 194C70 180 80 172 94 166Z M126 146C142 160 148 178 138 194C130 180 120 172 106 166Z" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="68" cy="96" rx="18" ry="24" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2" />
          <ellipse cx="132" cy="96" rx="18" ry="24" fill={SHADOW_DARK} stroke={RIM} strokeWidth="2" />
          <g className="an-eyes" style={{ transformOrigin: '100px 96px' }}>
            <ellipse cx="68" cy="96" rx="12" ry="17" fill="#c4b5fd" opacity=".55" />
            <ellipse cx="132" cy="96" rx="12" ry="17" fill="#c4b5fd" opacity=".55" />
            <ellipse cx="64" cy="88" rx="4" ry="6" fill="#fff" />
            <ellipse cx="128" cy="88" rx="4" ry="6" fill="#fff" />
          </g>
          <path d="M80 56C88 50 96 48 104 48" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".45" />
        </g>
      )
  }
}

/** Square animated card art for a shadow soldier: a creature rising from purple smoke. */
export function AnimeShadow({ scene, id }: { scene: ShadowScene; id: string }) {
  return (
    <svg viewBox="0 0 200 200" className="art anime" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`as-${id}`} cx="50%" cy="78%" r="80%">
          <stop offset="0" stopColor="#7c4dff" stopOpacity=".7" />
          <stop offset=".45" stopColor="#1f0f45" />
          <stop offset="1" stopColor="#050310" />
        </radialGradient>
        <linearGradient id={`am-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b6bff" stopOpacity="0" />
          <stop offset="1" stopColor="#8b6bff" stopOpacity=".7" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#as-${id})`} />
      <SpeedLines cx={100} cy={120} color="#a78bfa" count={24} />
      <g className="an-float an-float-slow">{shadowSubject(scene)}</g>
      {[0, 1, 2, 3, 4].map(i => (
        <path
          key={i}
          className="an-smoke"
          style={{ animationDelay: `${i * 0.9}s` }}
          d={`M${10 + i * 42} 200C${i * 42} 180 ${26 + i * 42} 170 ${14 + i * 42} 150C${30 + i * 42} 160 ${40 + i * 42} 180 ${30 + i * 42} 200Z`}
          fill="#a78bfa"
          opacity=".35"
        />
      ))}
      <rect y="150" width="200" height="50" fill={`url(#am-${id})`} />
      <Particles w={200} h={200} color="#c4b5fd" n={7} />
    </svg>
  )
}
