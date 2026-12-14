// Original fan-made artwork (generic motifs and silhouettes), drawn in SVG for this site.
// Nothing here copies official character designs.

export type Motif = 'daggers' | 'sword' | 'shield' | 'badge' | 'flame' | 'peak'
export type ShadowKind = 'knight' | 'heavy' | 'beast' | 'mage' | 'insect'

const rankColor: Record<string, string> = {
  E: '#94a3b8', D: '#34d399', C: '#60a5fa', B: '#a78bfa', A: '#fb923c', S: '#fbbf24', National: '#c4b5fd',
}

function MotifShape({ motif }: { motif: Motif }) {
  switch (motif) {
    case 'daggers':
      return (
        <g>
          <g transform="rotate(-35 160 100)">
            <path d="M160 30l9 22-3 60h-12l-3-60z" />
            <rect x="146" y="112" width="28" height="6" rx="2" />
            <rect x="155" y="118" width="10" height="26" rx="3" />
          </g>
          <g transform="rotate(35 160 100)">
            <path d="M160 30l9 22-3 60h-12l-3-60z" />
            <rect x="146" y="112" width="28" height="6" rx="2" />
            <rect x="155" y="118" width="10" height="26" rx="3" />
          </g>
        </g>
      )
    case 'sword':
      return (
        <g transform="rotate(30 160 100)">
          <path d="M160 18l8 16v92h-16V34z" />
          <rect x="138" y="126" width="44" height="7" rx="3" />
          <rect x="155" y="133" width="10" height="28" rx="3" />
          <circle cx="160" cy="166" r="6" />
        </g>
      )
    case 'shield':
      return (
        <g>
          <path d="M160 36l48 16v38c0 32-22 52-48 64-26-12-48-32-48-64V52z" />
          <path d="M136 88l24 18 24-18" fill="none" stroke="#05050f" strokeWidth="8" strokeLinejoin="round" />
        </g>
      )
    case 'badge':
      return (
        <g>
          <circle cx="160" cy="100" r="58" fill="none" strokeWidth="6" />
          <path d="M160 58l11 26 28 2-21 18 7 28-25-15-25 15 7-28-21-18 28-2z" />
        </g>
      )
    case 'flame':
      return (
        <g>
          <path d="M160 30c10 30 44 44 44 86 0 30-20 50-44 50s-44-20-44-50c0-22 12-36 22-46 0 18 8 28 16 30-6-26 2-50 6-70z" />
          <path d="M160 104c6 14 20 20 20 38 0 14-9 22-20 22s-20-8-20-22c0-10 6-16 10-20 0 8 4 12 8 12-3-10 0-22 2-30z" fill="#05050f" />
        </g>
      )
    case 'peak':
      return (
        <g>
          <path d="M70 168l58-104 26 40 24-30 72 94z" />
          <path d="M128 64l10 30-12 14 14 18" fill="none" stroke="#05050f" strokeWidth="5" strokeLinejoin="round" />
        </g>
      )
  }
}

/** Hunter card art: rank-coloured gate rings, a grid, and a glowing role motif. 16:10. */
export function HunterArt({ motif, rank, id }: { motif: Motif; rank: string; id: string }) {
  const c = rankColor[rank] ?? '#4fd8ff'
  const label = rank === 'National' ? 'N' : rank
  return (
    <svg viewBox="0 0 320 200" className="art" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`hbg-${id}`} cx="50%" cy="50%" r="65%">
          <stop offset="0" stopColor={c} stopOpacity=".35" />
          <stop offset=".55" stopColor="#0b1630" />
          <stop offset="1" stopColor="#04040c" />
        </radialGradient>
        <filter id={`hglow-${id}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <pattern id={`hgrid-${id}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke={c} strokeOpacity=".12" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#hbg-${id})`} />
      <rect width="320" height="200" fill={`url(#hgrid-${id})`} />
      <text x="300" y="190" textAnchor="end" fontFamily="Orbitron, sans-serif" fontWeight="900" fontSize="120" fill={c} opacity=".08">{label}</text>
      <circle cx="160" cy="100" r="86" fill="none" stroke={c} strokeOpacity=".35" strokeWidth="2" strokeDasharray="4 10" />
      <circle cx="160" cy="100" r="70" fill="none" stroke={c} strokeOpacity=".55" strokeWidth="1.5" />
      <g fill={c} stroke={c} filter={`url(#hglow-${id})`} opacity=".95">
        <MotifShape motif={motif} />
      </g>
      <path d="M12 12h26M12 12v26M308 188h-26M308 188v-26" stroke={c} strokeWidth="2" opacity=".7" />
    </svg>
  )
}

function ShadowShape({ kind }: { kind: ShadowKind }) {
  switch (kind) {
    case 'knight':
      return (
        <g>
          <path d="M100 40c-20 0-32 16-32 38v14h64V78c0-22-12-38-32-38z" />
          <path d="M56 176c0-40 18-66 44-72 26 6 44 32 44 72z" />
          <path d="M44 112l20-14 10 18-18 16zM156 112l-20-14-10 18 18 16z" />
          <rect x="148" y="70" width="6" height="104" />
          <rect x="138" y="96" width="26" height="6" />
        </g>
      )
    case 'heavy':
      return (
        <g>
          <path d="M100 52c-14 0-22 10-22 24v12h44V76c0-14-8-24-22-24z" />
          <path d="M40 178c0-44 14-74 60-80 46 6 60 36 60 80z" />
          <path d="M28 110c0-14 14-22 30-20l10 30-36 10zM172 110c0-14-14-22-30-20l-10 30 36 10z" />
        </g>
      )
    case 'beast':
      return (
        <g>
          <path d="M24 170c0-30 12-58 40-70 6-20 22-32 40-30 10-14 30-14 40-2 18 2 30 16 30 34 14 14 10 46 10 68H150c0-12-4-22-12-26-10 10-30 10-46 6-6 8-8 14-8 20H60c0-8-6-16-14-16-6 6-8 12-8 16z" />
          <circle cx="146" cy="64" r="8" />
          <circle cx="170" cy="62" r="7" />
        </g>
      )
    case 'mage':
      return (
        <g>
          <path d="M100 36c-18 0-30 20-30 40 0 10 2 18 6 24-22 14-34 42-38 76h124c-4-34-16-62-38-76 4-6 6-14 6-24 0-20-12-40-30-40z" />
          <rect x="150" y="56" width="5" height="122" />
          <circle cx="152.5" cy="48" r="11" />
        </g>
      )
    case 'insect':
      return (
        <g>
          <path d="M100 96c-40-30-74-28-86 0 20 2 46 14 72 34zM100 96c40-30 74-28 86 0-20 2-46 14-72 34z" opacity=".55" />
          <path d="M100 54c-16 0-26 14-26 30 0 12 6 20 12 26-14 10-22 32-24 66h76c-2-34-10-56-24-66 6-6 12-14 12-26 0-16-10-30-26-30z" />
          <path d="M88 58c-6-14-16-22-28-24M112 58c6-14 16-22 28-24" fill="none" strokeWidth="4" strokeLinecap="round" />
          <path d="M90 104l-8 14 12-6M110 104l8 14-12-6" />
        </g>
      )
  }
}

const eyeY: Record<ShadowKind, number> = { knight: 72, heavy: 74, beast: 0, mage: 74, insect: 82 }

/** Shadow card art: a silhouette rising from purple mist, with glowing eyes. Square. */
export function ShadowArt({ kind, id }: { kind: ShadowKind; id: string }) {
  const y = eyeY[kind]
  return (
    <svg viewBox="0 0 200 200" className="art" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`sbg-${id}`} cx="50%" cy="80%" r="80%">
          <stop offset="0" stopColor="#6d4bff" stopOpacity=".55" />
          <stop offset=".5" stopColor="#1a0f3d" />
          <stop offset="1" stopColor="#050310" />
        </radialGradient>
        <filter id={`sglow-${id}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <linearGradient id={`smist-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b6bff" stopOpacity="0" />
          <stop offset="1" stopColor="#8b6bff" stopOpacity=".55" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#sbg-${id})`} />
      <g fill="#030208" stroke="#8b6bff" strokeOpacity=".7" strokeWidth="1.5" filter={`url(#sglow-${id})`}>
        <ShadowShape kind={kind} />
      </g>
      {y > 0 && (
        <g fill="#d8ccff" filter={`url(#sglow-${id})`}>
          <ellipse cx="91" cy={y} rx="4" ry="2.4" />
          <ellipse cx="109" cy={y} rx="4" ry="2.4" />
        </g>
      )}
      {kind === 'beast' && (
        <g fill="#d8ccff" filter={`url(#sglow-${id})`}>
          <ellipse cx="160" cy="88" rx="3.5" ry="2.2" />
        </g>
      )}
      <rect y="140" width="200" height="60" fill={`url(#smist-${id})`} />
      <path d="M0 184c30-10 50 6 80-2s50-12 70-2 36 6 50 0v20H0z" fill="#8b6bff" opacity=".35" />
    </svg>
  )
}
