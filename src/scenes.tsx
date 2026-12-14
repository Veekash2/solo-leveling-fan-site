import type { ReactNode } from 'react'

/*
 * Animated anime-style background scenes for the hero and the gallery.
 * Original SVG drawings (places, skies, creatures and UI), cel-shaded with ink outlines.
 * All motion is CSS (classes prefixed "an-" / "sc-") and stops under prefers-reduced-motion.
 */

const INK = '#07071a'

/** Small deterministic pseudo-random generator, so scenes look the same on every render. */
function rand(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function Stars({ w, h, n, seed = 1 }: { w: number; h: number; n: number; seed?: number }) {
  const r = rand(seed)
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = r() * w
        const y = r() * h
        const s = r() * 1.4 + 0.4
        return <circle key={i} className="sc-star" cx={x} cy={y} r={s} fill="#fff" style={{ animationDelay: `${(r() * 4).toFixed(2)}s` }} />
      })}
    </g>
  )
}

function Skyline({ w, base, h, seed = 3, color = '#0b0a22', lit = '#ffd27a' }: { w: number; base: number; h: number; seed?: number; color?: string; lit?: string }) {
  const r = rand(seed)
  const blocks: ReactNode[] = []
  const windows: ReactNode[] = []
  let x = -10
  let i = 0
  while (x < w + 10) {
    const bw = 18 + r() * 34
    const bh = h * (0.35 + r() * 0.65)
    blocks.push(<rect key={`b${i}`} x={x} y={base - bh} width={bw} height={bh + 2} fill={color} stroke={INK} strokeWidth="1.5" />)
    if (r() > 0.5) blocks.push(<rect key={`a${i}`} x={x + bw / 2 - 1} y={base - bh - 10} width="2" height="10" fill={color} />)
    for (let wy = base - bh + 6; wy < base - 6; wy += 9) {
      for (let wx = x + 4; wx < x + bw - 5; wx += 8) {
        if (r() > 0.72) {
          windows.push(
            <rect key={`w${i}-${wx.toFixed(0)}-${wy.toFixed(0)}`} className={r() > 0.8 ? 'sc-window' : undefined} x={wx} y={wy} width="3" height="4" fill={lit} opacity=".85" style={{ animationDelay: `${(r() * 6).toFixed(2)}s` }} />,
          )
        }
      }
    }
    x += bw + 2
    i++
  }
  return <g>{blocks}{windows}</g>
}

function Motes({ w, h, n, color, seed = 7 }: { w: number; h: number; n: number; color: string; seed?: number }) {
  const r = rand(seed)
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <circle
          key={i}
          className="an-particle"
          cx={r() * w}
          cy={h * (0.5 + r() * 0.5)}
          r={1 + r() * 2}
          fill={color}
          style={{ animationDelay: `${(r() * 6).toFixed(2)}s`, animationDuration: `${(5 + r() * 5).toFixed(2)}s` }}
        />
      ))}
    </g>
  )
}

/** A swirling blue gate. */
function Portal({ cx, cy, rx, ry, id }: { cx: number; cy: number; rx: number; ry: number; id: string }) {
  return (
    <g>
      <defs>
        <radialGradient id={`pg-${id}`}>
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".25" stopColor="#7de6ff" />
          <stop offset=".6" stopColor="#3b5bff" />
          <stop offset="1" stopColor="#1a0f45" />
        </radialGradient>
      </defs>
      <ellipse className="sc-pulse" cx={cx} cy={cy} rx={rx * 1.5} ry={ry * 1.5} fill="#4fd8ff" opacity=".18" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#pg-${id})`} stroke={INK} strokeWidth="3" />
      <g className="sc-swirl" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        {[0.85, 0.65, 0.45].map((k, i) => (
          <ellipse key={i} cx={cx} cy={cy} rx={rx * k} ry={ry * k} fill="none" stroke="#e0f7ff" strokeWidth={2 - i * 0.4} strokeDasharray={`${18 - i * 4} ${10 + i * 4}`} opacity={0.8 - i * 0.2} />
        ))}
      </g>
    </g>
  )
}

// ---------- hero ----------

/** Full-bleed animated night scene behind the hero text. */
export function HeroScene() {
  return (
    <svg className="hero-scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05051a" />
          <stop offset=".55" stopColor="#1a1450" />
          <stop offset="1" stopColor="#3a1f6e" />
        </linearGradient>
        <linearGradient id="hs-aurora" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4fd8ff" stopOpacity="0" />
          <stop offset=".3" stopColor="#4fd8ff" stopOpacity=".55" />
          <stop offset=".7" stopColor="#8b6bff" stopOpacity=".5" />
          <stop offset="1" stopColor="#8b6bff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#hs-sky)" />
      <Stars w={1600} h={560} n={140} seed={11} />
      <g className="sc-drift">
        <path d="M-200 220C100 120 400 300 700 200S1300 80 1800 200L1800 260C1300 150 1000 300 700 270S100 200 -200 290Z" fill="url(#hs-aurora)" opacity=".7" />
      </g>
      <g className="sc-drift sc-drift-b">
        <path d="M-200 330C200 250 500 400 900 310S1500 230 1800 320L1800 360C1500 280 1200 420 900 370S200 320 -200 380Z" fill="url(#hs-aurora)" opacity=".45" />
      </g>
      <circle cx="1310" cy="170" r="58" fill="#e9e4ff" stroke={INK} strokeWidth="3" />
      <circle cx="1290" cy="155" r="58" fill="#1a1450" opacity=".35" />
      <Skyline w={1600} base={900} h={300} seed={5} color="#0a0920" />
      <Skyline w={1600} base={900} h={190} seed={9} color="#050414" lit="#7de6ff" />
      <Motes w={1600} h={900} n={40} color="#7de6ff" seed={21} />
    </svg>
  )
}

// ---------- gallery scenes (400 x 300) ----------

function GateOverCity() {
  return (
    <>
      <defs>
        <linearGradient id="g1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060620" />
          <stop offset="1" stopColor="#2b1a6b" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g1-sky)" />
      <Stars w={400} h={200} n={50} seed={2} />
      <g className="an-lines" style={{ transformOrigin: '200px 100px' }}>
        {Array.from({ length: 20 }, (_, i) => {
          const a = (i / 20) * Math.PI * 2
          return <path key={i} d={`M200 100L${200 + Math.cos(a - 0.03) * 300} ${100 + Math.sin(a - 0.03) * 300}L${200 + Math.cos(a + 0.03) * 300} ${100 + Math.sin(a + 0.03) * 300}Z`} fill="#7de6ff" opacity=".08" />
        })}
      </g>
      <path className="sc-pulse" d="M170 120L230 120L300 300H100Z" fill="#7de6ff" opacity=".18" />
      <Portal cx={200} cy={100} rx={64} ry={44} id="g1" />
      <Skyline w={400} base={300} h={120} seed={4} />
      <Motes w={400} h={300} n={14} color="#7de6ff" seed={3} />
    </>
  )
}

function Corridor() {
  return (
    <>
      <rect width="400" height="300" fill="#0b0712" />
      <path d="M0 0L150 95H250L400 0Z" fill="#1a1020" stroke={INK} strokeWidth="2" />
      <path d="M0 300L150 195H250L400 300Z" fill="#221627" stroke={INK} strokeWidth="2" />
      <path d="M0 0L150 95V195L0 300Z" fill="#2a1a30" stroke={INK} strokeWidth="2" />
      <path d="M400 0L250 95V195L400 300Z" fill="#1f1426" stroke={INK} strokeWidth="2" />
      <rect x="150" y="95" width="100" height="100" fill="#050308" stroke={INK} strokeWidth="2" />
      {[40, 80, 115].map((y, i) => (
        <g key={i} stroke="#3d2846" strokeWidth="1.5">
          <path d={`M${y * 1.3} ${y * 0.8}L${y * 1.3} ${300 - y * 0.8}`} />
          <path d={`M${400 - y * 1.3} ${y * 0.8}L${400 - y * 1.3} ${300 - y * 0.8}`} />
        </g>
      ))}
      {[[70, 130], [330, 130]].map(([x, y], i) => (
        <g key={i}>
          <circle className="sc-pulse" cx={x} cy={y - 14} r="40" fill="#fb923c" opacity=".18" />
          <rect x={x - 4} y={y} width="8" height="22" fill="#5a3418" stroke={INK} strokeWidth="2" />
          <g className="an-flicker" style={{ transformOrigin: `${x}px ${y}px` }}>
            <path d={`M${x} ${y - 30}C${x + 10} ${y - 18} ${x + 12} ${y - 6} ${x} ${y}C${x - 12} ${y - 6} ${x - 10} ${y - 18} ${x} ${y - 30}Z`} fill="#fb923c" stroke={INK} strokeWidth="2" />
            <path d={`M${x} ${y - 18}C${x + 5} ${y - 10} ${x + 5} ${y - 4} ${x} ${y - 1}C${x - 5} ${y - 4} ${x - 5} ${y - 10} ${x} ${y - 18}Z`} fill="#fde68a" />
          </g>
        </g>
      ))}
      <g className="an-blink" style={{ transformOrigin: '200px 145px' }}>
        <ellipse cx="186" cy="145" rx="6" ry="3" fill="#ef4444" />
        <ellipse cx="214" cy="145" rx="6" ry="3" fill="#ef4444" />
      </g>
      <ellipse className="sc-pulse" cx="200" cy="145" rx="34" ry="12" fill="#ef4444" opacity=".2" />
      <rect className="sc-fog" x="-40" y="230" width="480" height="70" fill="#8b6bff" opacity=".18" rx="35" />
    </>
  )
}

function IceCavern() {
  const r = rand(17)
  return (
    <>
      <defs>
        <radialGradient id="g3-bg" cx="50%" cy="60%" r="70%">
          <stop offset="0" stopColor="#7de6ff" stopOpacity=".6" />
          <stop offset=".5" stopColor="#0c3a52" />
          <stop offset="1" stopColor="#03121c" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g3-bg)" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = i * 48 - 10
        const l = 50 + r() * 70
        return (
          <g key={`t${i}`}>
            <path d={`M${x} 0L${x + 40} 0L${x + 20} ${l}Z`} fill="#bfefff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d={`M${x + 20} 0L${x + 40} 0L${x + 20} ${l}Z`} fill="#6cc6e6" />
          </g>
        )
      })}
      {[[90, 300, 70], [170, 300, 110], [250, 300, 80], [320, 300, 120]].map(([x, y, hh], i) => (
        <g key={`c${i}`}>
          <path d={`M${x - 18} ${y}L${x} ${y - hh}L${x + 18} ${y}Z`} fill="#dff7ff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d={`M${x} ${y - hh}L${x + 18} ${y}H${x}Z`} fill="#7fd3ef" />
          <path className="sc-shine" d={`M${x - 6} ${y - 20}L${x - 2} ${y - hh + 22}`} stroke="#fff" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: `${i * 0.6}s` }} />
        </g>
      ))}
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={`s${i}`} className="sc-snow" cx={r() * 400} cy={-10} r={1 + r() * 2} fill="#fff" style={{ animationDelay: `${(r() * 6).toFixed(2)}s`, animationDuration: `${(5 + r() * 4).toFixed(2)}s` }} />
      ))}
    </>
  )
}

function LavaRift() {
  return (
    <>
      <defs>
        <linearGradient id="g4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12060a" />
          <stop offset="1" stopColor="#5a1408" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g4-sky)" />
      <path d="M0 190L90 120L130 140L190 60L230 70L280 130L330 110L400 160V300H0Z" fill="#1c0b0b" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path className="sc-pulse" d="M190 60L205 40L218 58L230 70Z" fill="#fb923c" />
      <path className="sc-smoke-big" d="M200 50C180 20 220 0 200 -30C240 -10 230 20 214 48Z" fill="#3a2020" opacity=".7" />
      <path d="M0 230C80 210 160 236 240 220S360 210 400 222V300H0Z" fill="#120606" />
      <path className="sc-lava" d="M10 260L70 246L110 262L170 240L210 258L260 236L320 252L390 240" fill="none" stroke="#fb923c" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path className="sc-lava" d="M60 286L120 274L180 290L250 272L330 284" fill="none" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: '.8s' }} />
      <Motes w={400} h={300} n={22} color="#fb923c" seed={41} />
    </>
  )
}

function ShadowLegion() {
  const soldier = (x: number, y: number, s: number, i: number) => (
    <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 -70V40" stroke="#2d1b5e" strokeWidth="3" />
      <path d="M-4 -70L0 -82L4 -70Z" fill="#8b6bff" />
      <path d="M-26 40C-24 4 -14 -8 0 -10C14 -8 24 4 26 40Z" fill="#0e081f" stroke="#8b6bff" strokeWidth="1.5" />
      <path d="M-11 -12C-11 -30 -6 -38 0 -38C6 -38 11 -30 11 -12Z" fill="#0e081f" stroke="#8b6bff" strokeWidth="1.5" />
      <g className="an-eyes" style={{ animationDelay: `${(i % 5) * 0.4}s` }}>
        <rect x="-7" y="-26" width="5" height="2.5" fill="#e9e4ff" />
        <rect x="2" y="-26" width="5" height="2.5" fill="#e9e4ff" />
      </g>
    </g>
  )
  const back = Array.from({ length: 9 }, (_, i) => soldier(20 + i * 46, 220, 0.6, i))
  const front = Array.from({ length: 6 }, (_, i) => soldier(30 + i * 70, 272, 1, i + 9))
  return (
    <>
      <defs>
        <radialGradient id="g5-bg" cx="50%" cy="25%" r="80%">
          <stop offset="0" stopColor="#6d4bff" stopOpacity=".7" />
          <stop offset=".5" stopColor="#1a0d3d" />
          <stop offset="1" stopColor="#050310" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g5-bg)" />
      <Stars w={400} h={140} n={30} seed={8} />
      <circle className="sc-pulse" cx="200" cy="70" r="56" fill="#a78bfa" opacity=".25" />
      <circle cx="200" cy="70" r="36" fill="#e9e4ff" stroke={INK} strokeWidth="3" />
      <path d="M0 210H400V300H0Z" fill="#0a0618" />
      {back}
      {front}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <path key={i} className="an-smoke" style={{ animationDelay: `${i * 0.7}s` }} d={`M${20 + i * 70} 300C${10 + i * 70} 280 ${36 + i * 70} 270 ${24 + i * 70} 250C${40 + i * 70} 262 ${50 + i * 70} 280 ${40 + i * 70} 300Z`} fill="#a78bfa" opacity=".3" />
      ))}
    </>
  )
}

function SystemNotice() {
  return (
    <>
      <defs>
        <linearGradient id="g6-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#040616" />
          <stop offset="1" stopColor="#14214a" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#g6-sky)" />
      <Stars w={400} h={300} n={40} seed={13} />
      <Skyline w={400} base={300} h={90} seed={14} color="#070a1c" lit="#7de6ff" />
      <g className="an-float">
        <rect className="sc-pulse" x="64" y="52" width="272" height="136" fill="#4fd8ff" opacity=".12" rx="4" />
        <path d="M76 64H324V176H76Z" fill="rgba(8, 20, 48, .88)" stroke="#7de6ff" strokeWidth="2" />
        <path d="M76 64H96M76 64V84M324 176H304M324 176V156" stroke="#e0f7ff" strokeWidth="4" />
        <rect x="160" y="78" width="80" height="16" fill="#4fd8ff" />
        <text x="200" y="90" textAnchor="middle" fontFamily="Orbitron, sans-serif" fontWeight="700" fontSize="10" fill="#05050f" letterSpacing="2">NOTICE</text>
        <text x="200" y="122" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#e0f7ff">A new quest has arrived.</text>
        <text x="200" y="146" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#7de6ff">Accept?  [ YES ]  [ NO ]</text>
        <rect className="sc-cursor" x="290" y="114" width="6" height="11" fill="#e0f7ff" />
        <rect className="sc-scan" x="76" y="64" width="248" height="6" fill="#7de6ff" opacity=".25" />
      </g>
      <Motes w={400} h={300} n={12} color="#7de6ff" seed={15} />
    </>
  )
}

function MistForest() {
  const r = rand(29)
  const tree = (x: number, base: number, h: number, c: string, k: number) => (
    <g key={k}>
      <path d={`M${x} ${base - h}L${x + h * 0.28} ${base - h * 0.45}H${x + h * 0.14}L${x + h * 0.34} ${base}H${x - h * 0.34}L${x - h * 0.14} ${base - h * 0.45}H${x - h * 0.28}Z`} fill={c} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  )
  return (
    <>
      <defs>
        <linearGradient id="e-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1a22" />
          <stop offset="1" stopColor="#24443e" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#e-sky)" />
      <circle cx="300" cy="70" r="30" fill="#d8f3e8" opacity=".5" />
      {Array.from({ length: 12 }, (_, i) => tree(i * 36 + r() * 10, 230, 110 + r() * 50, '#173530', i))}
      <rect className="sc-fog" x="-60" y="170" width="520" height="60" rx="30" fill="#cfe8e0" opacity=".18" />
      {Array.from({ length: 9 }, (_, i) => tree(i * 50 - 10 + r() * 14, 300, 130 + r() * 40, '#0b1d1a', i + 20))}
      <rect className="sc-fog" x="-40" y="240" width="500" height="70" rx="35" fill="#cfe8e0" opacity=".14" style={{ animationDelay: '-4s' }} />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={`f${i}`} className="sc-firefly" cx={r() * 400} cy={140 + r() * 140} r="2" fill="#d9f99d" style={{ animationDelay: `${(r() * 5).toFixed(2)}s`, animationDuration: `${(3 + r() * 3).toFixed(2)}s` }} />
      ))}
    </>
  )
}

function TempleRuins() {
  return (
    <>
      <defs>
        <linearGradient id="c-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1a12" />
          <stop offset="1" stopColor="#3b3a1c" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#c-sky)" />
      <Stars w={400} h={120} n={25} seed={31} />
      <path d="M120 250V110L150 80H250L280 110V250Z" fill="#5c5a3a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M200 80H250L280 110V250H200Z" fill="#454328" />
      <path d="M150 80L170 50H230L250 80Z" fill="#6e6b45" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M180 50L188 30H212L220 50Z" fill="#7d7a50" stroke={INK} strokeWidth="2" />
      <path d="M170 250V170C170 150 230 150 230 170V250Z" fill="#0b0a05" stroke={INK} strokeWidth="2.5" />
      <ellipse className="sc-pulse" cx="200" cy="205" rx="26" ry="40" fill="#34d399" opacity=".35" />
      {[[140, 140], [260, 140], [140, 200], [260, 200], [200, 120]].map(([x, y], i) => (
        <path key={i} className="sc-rune" style={{ animationDelay: `${i * 0.5}s` }} d={`M${x - 6} ${y}L${x} ${y - 8}L${x + 6} ${y}L${x} ${y + 8}Z M${x} ${y - 8}V${y + 8}`} fill="none" stroke="#6ee7b7" strokeWidth="2" />
      ))}
      <path d="M40 300V150H80V300Z M320 300V170H360V300Z" fill="#4a4830" stroke={INK} strokeWidth="2" />
      <path d="M36 150H84V140H36Z M316 170H364V160H316Z" fill="#6e6b45" stroke={INK} strokeWidth="2" />
      <path className="sc-sway" d="M80 140C96 170 70 200 92 236M322 160C306 190 330 220 310 260M250 80C262 110 246 130 262 160" fill="none" stroke="#2f6b3a" strokeWidth="4" strokeLinecap="round" />
      <path d="M0 250H400V300H0Z" fill="#1d2414" />
      <Motes w={400} h={300} n={12} color="#6ee7b7" seed={33} />
    </>
  )
}

function StormCity() {
  return (
    <>
      <defs>
        <linearGradient id="a-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0c1c" />
          <stop offset="1" stopColor="#262c52" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#a-sky)" />
      <rect className="sc-flash" width="400" height="300" fill="#e0e7ff" />
      {[[60, 50, 90], [200, 36, 120], [330, 60, 100]].map(([x, y, w], i) => (
        <g key={i} className="sc-cloud" style={{ animationDelay: `${i * -3}s` }}>
          <path d={`M${x - w / 2} ${y + 18}C${x - w / 2} ${y} ${x - w / 4} ${y - 14} ${x} ${y - 6}C${x + w / 4} ${y - 18} ${x + w / 2} ${y} ${x + w / 2} ${y + 18}Z`} fill="#3a4170" stroke={INK} strokeWidth="2" />
        </g>
      ))}
      <path className="an-bolt" d="M210 40L180 120L204 122L170 210L236 108L210 106L236 40Z" fill="#fef9c3" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path className="an-bolt" style={{ animationDelay: '1.4s' }} d="M90 60L76 110L90 112L70 170L110 102L96 100L110 60Z" fill="#e0e7ff" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Skyline w={400} base={300} h={120} seed={35} color="#090b1a" lit="#fde68a" />
      {Array.from({ length: 40 }, (_, i) => (
        <path key={i} className="sc-rain" d={`M${(i * 53) % 400} -20l-6 18`} stroke="#a5b4fc" strokeWidth="1.2" opacity=".6" style={{ animationDelay: `${((i * 37) % 100) / 100}s` }} />
      ))}
    </>
  )
}

/** One animated background per gate rank (E to S), used behind the dungeon panel. */
export const rankScenes: Record<string, () => ReactNode> = {
  E: MistForest,
  D: Corridor,
  C: TempleRuins,
  B: IceCavern,
  A: StormCity,
  S: LavaRift,
}

export function RankScene({ rank }: { rank: string }) {
  const Scene = rankScenes[rank]
  if (!Scene) return null
  return (
    <svg className="gate-scene anime" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <Scene />
    </svg>
  )
}

export interface GalleryScene {
  id: string
  caption: string
  Scene: () => ReactNode
}

export const galleryScenes: GalleryScene[] = [
  { id: 'gate', caption: 'A gate opens over the city', Scene: GateOverCity },
  { id: 'corridor', caption: 'Something waits in the dungeon', Scene: Corridor },
  { id: 'ice', caption: 'Ice cavern', Scene: IceCavern },
  { id: 'lava', caption: 'Lava rift', Scene: LavaRift },
  { id: 'legion', caption: 'The shadow legion', Scene: ShadowLegion },
  { id: 'notice', caption: 'A System notice', Scene: SystemNotice },
]

/** One gallery scene as a 4:3 SVG. */
export function SceneSvg({ scene, label }: { scene: GalleryScene; label?: string }) {
  const { Scene } = scene
  return (
    <svg className="scene anime" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <Scene />
    </svg>
  )
}
