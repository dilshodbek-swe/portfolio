import React, { useEffect, useMemo, useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

// Syntax colours
const K = 'text-violet-400' // keyword
const V = 'text-sky-300' // variable
const T = 'text-amber-300' // type
const P = 'text-neutral-500' // punctuation
const PR = 'text-neutral-300' // property
const S = 'text-emerald-300' // string
const C = 'italic text-neutral-600' // comment

// Each line is a list of [text, className] tokens.
const CODE = [
  [['// hello, world 👋', C]],
  [['const ', K], ['dilshod', V], [': ', P], ['Developer', T], [' = {', P]],
  [['  role', PR], [': ', P], ["'Frontend Developer'", S], [',', P]],
  [['  stack', PR], [': [', P], ["'Next.js'", S], [', ', P], ["'TypeScript'", S], [', ', P], ["'Tailwind CSS'", S], ['],', P]],
  [['  basedIn', PR], [': ', P], ["'Budapest, HU'", S], [',', P]],
  [['  studying', PR], [': ', P], ["'MSc CS @ ELTE'", S], [',', P]],
  [['  availability', PR], [': ', P], ["'20–30 h/week'", S], [',', P]],
  [['  shipping', PR], [': ', P], ["'e-commerce + WMS'", S], [',', P]],
  [['}', P]],
  [],
  [['export default ', K], ['dilshod', V]],
]

const TYPE_SPEED_MS = 22

/** Editor window that types out a small "about me" object. */
const CodeCard = ({ className }) => {
  const reduceMotion = useReducedMotion()
  const total = useMemo(
    () => CODE.reduce((sum, line) => sum + line.reduce((s, [text]) => s + [...text].length, 0) + 1, 0),
    [],
  )
  const [typed, setTyped] = useState(reduceMotion ? total : 0)
  const done = typed >= total

  useEffect(() => {
    if (reduceMotion || done) return
    const id = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 900 : TYPE_SPEED_MS)
    return () => clearTimeout(id)
  }, [typed, done, reduceMotion])

  // 3D tilt following the cursor
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 150, damping: 18 })

  const handleMove = (e) => {
    if (reduceMotion) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  // Render tokens up to the number of typed characters.
  // Every line costs its characters + 1 for the newline.
  let offset = 0
  const lines = CODE.map((line, i) => {
    const start = offset
    const length = line.reduce((s, [text]) => s + [...text].length, 0)
    offset += length + 1

    let budget = Math.max(0, typed - start)
    const parts = []
    for (const [text, cls] of line) {
      if (budget <= 0) break
      const chars = [...text]
      parts.push(
        <span key={parts.length} className={cls}>
          {chars.slice(0, budget).join('')}
        </span>,
      )
      budget -= chars.length
    }

    const isCursorLine = done ? i === CODE.length - 1 : typed >= start && typed <= start + length
    return { parts, isCursorLine }
  })

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn('relative w-full', className)}
    >
      {/* glow behind the window */}
      <div className='absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-emerald-500/10 via-sky-500/10 to-violet-500/10 blur-2xl' />

      <div className='overflow-hidden rounded-xl border border-white/10 bg-neutral-950/80 shadow-2xl shadow-black backdrop-blur-md'>
        {/* title bar */}
        <div className='flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-2.5'>
          <span className='size-2.5 rounded-full bg-[#ff5f57]/80' />
          <span className='size-2.5 rounded-full bg-[#febc2e]/80' />
          <span className='size-2.5 rounded-full bg-[#28c840]/80' />
          <span className='ml-3 rounded-t-md border-x border-t border-white/10 bg-black/40 px-3 py-0.5 font-mono text-[11px] text-neutral-300'>
            dilshod.ts
          </span>
        </div>

        {/* code */}
        <pre className='min-h-[17rem] overflow-x-auto px-0 py-4 font-mono text-[11px] leading-6 sm:text-[13px]'>
          {lines.map(({ parts, isCursorLine }, i) => (
            <div key={i} className='flex'>
              <span className='w-10 shrink-0 select-none pr-4 text-right text-neutral-700'>{i + 1}</span>
              <code className='whitespace-pre'>
                {parts}
                {isCursorLine && (
                  <span className='ml-px inline-block h-4 w-[7px] translate-y-[3px] animate-pulse bg-sky-300/80' />
                )}
              </code>
            </div>
          ))}
        </pre>

        {/* status bar */}
        <div className='flex items-center justify-between border-t border-white/5 bg-white/[0.02] px-4 py-1.5 font-mono text-[10px] text-neutral-500'>
          <span className='flex items-center gap-1.5'>
            <span className='text-emerald-400'>⎇</span> main
          </span>
          <span className={cn('transition-colors', done ? 'text-emerald-400' : 'text-neutral-500')}>
            {done ? '✓ 0 problems' : 'typing…'}
          </span>
          <span className='hidden sm:inline'>TypeScript · UTF-8</span>
        </div>
      </div>

      {/* floating badges */}
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className='absolute -left-4 -top-4 hidden rounded-lg border border-sky-400/30 bg-black/80 px-2.5 py-1 font-mono text-[11px] text-sky-300 shadow-lg backdrop-blur sm:block'
      >
        HEAD <span className='text-neutral-500'>→</span> <span className='text-emerald-300'>main</span>
      </motion.div>
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className='absolute -bottom-4 -right-3 hidden items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-black/80 px-2.5 py-1 font-mono text-[11px] text-emerald-300 shadow-lg backdrop-blur sm:flex'
      >
        <span className='size-1.5 rounded-full bg-emerald-400' /> build passing
      </motion.div>
    </motion.div>
  )
}

export default CodeCard
