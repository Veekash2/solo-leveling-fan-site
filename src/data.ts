// All descriptions are original fan-written summaries.

import type { Motif, ShadowKind } from './art'

export type Rank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S' | 'National'

export interface Hunter {
  id: string
  name: string
  korean: string
  rank: Rank
  title: string
  affiliation: string
  bio: string
  skills: string[]
  motif: Motif
}

export const hunters: Hunter[] = [
  {
    id: 'jinwoo',
    motif: 'daggers',
    name: 'Sung Jinwoo',
    korean: '성진우',
    rank: 'E',
    title: 'The Weakest Hunter',
    affiliation: 'Independent',
    bio: 'An E-rank hunter who takes the riskiest jobs to pay his mother\'s hospital bills. After a raid goes wrong, a mysterious System chooses him as its only Player, and he becomes the one hunter who can still level up.',
    skills: ['Necromancer class', 'Shadow Extraction', 'Stealth'],
  },
  {
    id: 'haein',
    motif: 'sword',
    name: 'Cha Hae-in',
    korean: '차해인',
    rank: 'S',
    title: 'The Sword Dancer',
    affiliation: 'Hunters Guild',
    bio: 'Vice-master of Korea\'s top guild and one of its fastest blades. She can sense mana as a smell, which makes most hunters unbearable to be around, except one.',
    skills: ['Swordsmanship', 'Mana sense'],
  },
  {
    id: 'jinho',
    motif: 'shield',
    name: 'Yoo Jinho',
    korean: '유진호',
    rank: 'D',
    title: 'The Loyal Sidekick',
    affiliation: 'Ahjin Guild',
    bio: 'The cheerful heir to a construction empire. Jinwoo saves his life in a dungeon, and Jinho decides on the spot that this is the person he will follow.',
    skills: ['Unshakeable loyalty', 'Deep pockets'],
  },
  {
    id: 'gunhee',
    motif: 'badge',
    name: 'Go Gunhee',
    korean: '고건희',
    rank: 'S',
    title: 'The Chairman',
    affiliation: 'Korean Hunters Association',
    bio: 'A veteran hunter who now runs the Association. He keeps the country\'s guilds in check and is quick to notice that Jinwoo is not what his records say.',
    skills: ['Leadership', 'Veteran instincts'],
  },
  {
    id: 'jongin',
    motif: 'flame',
    name: 'Choi Jong-in',
    korean: '최종인',
    rank: 'S',
    title: 'The Ultimate Fire Mage',
    affiliation: 'Hunters Guild (master)',
    bio: 'Master of the Hunters Guild and a mage whose fire spells can clear a battlefield. Calm and calculating, he is always recruiting.',
    skills: ['Fire magic', 'Guild strategy'],
  },
  {
    id: 'thomas',
    motif: 'peak',
    name: 'Thomas Andre',
    korean: '토마스 안드레',
    rank: 'National',
    title: 'The Goliath',
    affiliation: 'Scavenger Guild (USA)',
    bio: 'One of the few National Level hunters in the world: a mountain of a man whose strength alone is treated like a country\'s defense budget.',
    skills: ['Overwhelming strength', 'Durability'],
  },
]

export interface Shadow {
  name: string
  role: string
  origin: string
  bio: string
  kind: ShadowKind
}

export const shadows: Shadow[] = [
  { name: 'Igris', kind: 'knight', role: 'Knight commander', origin: 'Job Change trial', bio: 'A red-plumed knight and the first great shadow to kneel. Silent, precise and fiercely loyal.' },
  { name: 'Iron', kind: 'heavy', role: 'Heavy tank', origin: 'Former A-rank hunter', bio: 'A loud, armored brawler who absorbs punishment so the rest of the army doesn\'t have to.' },
  { name: 'Tank', kind: 'beast', role: 'Beast vanguard', origin: 'Ice bear', bio: 'A huge ice bear who charges first and asks questions never.' },
  { name: 'Tusk', kind: 'mage', role: 'Mage', origin: 'High orc shaman', bio: 'A powerful orc spellcaster who brings big area magic to the shadow army.' },
  { name: 'Beru', kind: 'insect', role: 'Ant king', origin: 'Jeju Island raid', bio: 'A terrifying insect king turned devoted (and very dramatic) servant.' },
]

export const ranks: { rank: Rank; label: string; text: string }[] = [
  { rank: 'E', label: 'Weakest', text: 'Barely stronger than ordinary people. Most E-ranks quit or do support work.' },
  { rank: 'D', label: 'Low', text: 'Can clear low-level gates in a group with care.' },
  { rank: 'C', label: 'Average', text: 'The backbone of most raid teams.' },
  { rank: 'B', label: 'Skilled', text: 'Strong enough to lead raids on mid-level gates.' },
  { rank: 'A', label: 'Elite', text: 'Guild aces. Every big guild competes to sign them.' },
  { rank: 'S', label: 'Top tier', text: 'A handful per country. Treated like national treasures.' },
  { rank: 'National', label: 'Beyond S', text: 'So strong that a single hunter shifts the balance between nations.' },
]

export interface Arc {
  title: string
  text: string
  spoiler?: boolean
}

export const arcs: Arc[] = [
  { title: 'The Double Dungeon', text: 'A routine low-rank raid opens onto a hidden temple with deadly rules. Jinwoo barely survives and wakes up with a game-like System that only he can see.' },
  { title: 'Daily Quests', text: 'The System demands push-ups, sit-ups, squats and a run every single day. Skipping it has consequences. Slowly, Jinwoo starts getting stronger.' },
  { title: 'Job Change', text: 'A brutal trial unlocks his class. Jinwoo learns to raise fallen enemies as shadow soldiers with one word: Arise.' },
  { title: 'The Red Gate', text: 'A gate turns red, trapping a group of hunters inside a frozen world. Jinwoo has to protect them without revealing how strong he has become.' },
  { title: 'Jeju Island', text: 'Korea\'s strongest hunters attempt to retake an island overrun by monster ants. The raid exposes Jinwoo\'s true power to the world.' },
  { title: 'Monarchs and Rulers', text: 'The truth behind the gates, the System and Jinwoo\'s power is revealed, and a war far bigger than any raid begins.', spoiler: true },
]

export const facts = [
  { value: '2016', label: 'Web novel begins' },
  { value: '2018', label: 'Webtoon launches' },
  { value: '2024', label: 'Anime premieres' },
  { value: 'E→S', label: 'Hunter ranks' },
]

export const quest = [
  { id: 'pushups', label: 'Push-ups', goal: 100, step: 25, unit: '' },
  { id: 'situps', label: 'Sit-ups', goal: 100, step: 25, unit: '' },
  { id: 'squats', label: 'Squats', goal: 100, step: 25, unit: '' },
  { id: 'run', label: 'Running', goal: 10, step: 2.5, unit: 'km' },
] as const

export const statNames = ['STR', 'AGI', 'PER', 'VIT', 'INT'] as const
export type StatName = (typeof statNames)[number]
