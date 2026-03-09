// Visual config for each git-graph lane on the Experience page.
// Class names are written out in full so Tailwind can detect them.
export const LANES = {
  work: {
    label: 'work',
    offset: 0, // sits on the main rail
    dot: 'border-emerald-400 bg-emerald-400',
    ring: 'bg-emerald-400/40',
    text: 'text-emerald-400',
    tag: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
    stroke: '#34d399',
    edge: 'border-emerald-400/40',
    glow: 'rgba(52,211,153,0.10)',
  },
  edu: {
    label: 'edu',
    offset: 1,
    dot: 'border-sky-400 bg-sky-400',
    ring: 'bg-sky-400/40',
    text: 'text-sky-400',
    tag: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
    stroke: '#38bdf8',
    edge: 'border-sky-400/40',
    glow: 'rgba(56,189,248,0.10)',
  },
  community: {
    label: 'community',
    offset: 1,
    dot: 'border-violet-400 bg-violet-400',
    ring: 'bg-violet-400/40',
    text: 'text-violet-400',
    tag: 'text-violet-300 border-violet-400/30 bg-violet-400/10',
    stroke: '#a78bfa',
    edge: 'border-violet-400/40',
    glow: 'rgba(167,139,250,0.10)',
  },
}

/** Stable, git-looking 7-char hash derived from a string (decorative only). */
export function shortHash(input) {
  let h = 0x811c9dc5
  for (const ch of input) {
    h ^= ch.charCodeAt(0)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return (h.toString(16) + 'a3f9c1e').slice(0, 7)
}
