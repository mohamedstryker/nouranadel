export type ConceptSlug = 'risograph' | 'kinetic' | 'tactile' | 'editorial'

export type Concept = {
  slug: ConceptSlug
  name: string
  direction: string
  fonts: string
  cover: string
  palette: { label: string; hex: string }[]
}

export const concepts: Concept[] = [
  {
    slug: 'risograph',
    name: 'Risograph',
    direction:
      'Screen-printed posters: fluorescent ink, misregistered type, halftone dots and loud condensed headlines.',
    fonts: 'Anton / IBM Plex Mono',
    cover: '/work/sahara-sound.png',
    palette: [
      { label: 'Paper', hex: '#f1eadb' },
      { label: 'Ink', hex: '#1b1a1f' },
      { label: 'Fluoro pink', hex: '#ff3cac' },
      { label: 'Riso blue', hex: '#2d3cff' },
    ],
  },
  {
    slug: 'kinetic',
    name: 'Kinetic Type',
    direction:
      'Typography as the main event: oversized words in motion, outlined headlines and hover-revealed project previews.',
    fonts: 'Bricolage Grotesque',
    cover: '/work/orbit-fintech.png',
    palette: [
      { label: 'Night', hex: '#0e0b16' },
      { label: 'Light', hex: '#f6f3ff' },
      { label: 'Magenta', hex: '#ff4fd8' },
      { label: 'Violet', hex: '#7b5cff' },
    ],
  },
  {
    slug: 'tactile',
    name: 'Tactile Clay',
    direction:
      'Soft sculpted surfaces with real depth: a serif voice, product photography on clay plinths and cobalt accents.',
    fonts: 'Fraunces / Manrope',
    cover: '/work/vesper-jewelry.png',
    palette: [
      { label: 'Clay', hex: '#dcd6cc' },
      { label: 'Surface', hex: '#e9e4da' },
      { label: 'Ink', hex: '#1f1e25' },
      { label: 'Cobalt', hex: '#3450f0' },
    ],
  },
  {
    slug: 'editorial',
    name: 'Editorial Grid',
    direction:
      'Magazine pacing: an asymmetric grid, a large serif display face, captions and a single red accent.',
    fonts: 'Instrument Serif / Inter Tight',
    cover: '/work/lumen-coffee.png',
    palette: [
      { label: 'Paper', hex: '#f5f4f0' },
      { label: 'Ink', hex: '#101010' },
      { label: 'Red', hex: '#d7263d' },
      { label: 'Stone', hex: '#5d5a54' },
    ],
  },
]
