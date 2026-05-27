'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const words = ['SaaS', 'E-commerce', 'Healthcare', 'Dev Tools']

function useRotatingWord(list: string[], interval = 2600) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % list.length), interval)
    return () => clearInterval(id)
  }, [list, interval])
  return list[index]
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Hero() {
  const currentWord = useRotatingWord(words)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden"
      style={{ paddingTop: '64px' }}
    >
      {/* Ambient gradient blob */}
      <div
        className="pointer-events-none absolute top-[-80px] left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-3xl opacity-30"
        style={{
          background:
            'radial-gradient(ellipse, var(--gold-glow) 0%, transparent 70%)',
        }}
      />

      {/* Main content */}
      <div className="container-tight flex-1 flex flex-col justify-center pt-20 pb-16">
        {/* Availability badge */}
        <motion.div {...fadeUp(0.1)} className="mb-12">
          <div className="available-badge w-fit">
            <span className="available-dot" />
            Available for new projects
          </div>
        </motion.div>

        {/* Headline */}
        <div className="mb-10">
          <motion.h1
            {...fadeUp(0.2)}
            className="text-fluid-hero font-display leading-none mb-0"
            style={{ color: 'var(--ink)' }}
          >
            <span className="block">Product</span>
            <span
              className="block italic"
              style={{ color: 'var(--gold)' }}
            >
              Designer
            </span>
            <span className="block">& Strategist</span>
          </motion.h1>
        </div>

        {/* Divider row */}
        <motion.div
          {...fadeUp(0.35)}
          className="flex items-center gap-5 mb-10"
        >
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          <span
            className="text-xs"
            style={{
              color: 'var(--ink-muted)',
              fontFamily: 'var(--font-dm-mono)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            5 years experience
          </span>
        </motion.div>

        {/* Description + rotating tag */}
        <div className="grid md:grid-cols-2 gap-8 items-end">
          <motion.p
            {...fadeUp(0.45)}
            className="text-fluid-body max-w-md"
            style={{ color: 'var(--ink-muted)' }}
          >
            Hello, I&apos;m Arseny. I design digital products that people actually love to use —
            crafting interfaces across{' '}
            <span style={{ color: 'var(--ink)' }}>
              {words.join(', ')}
            </span>
            {' '}with equal care for pixel and purpose.
          </motion.p>

          <motion.div
            {...fadeUp(0.55)}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() =>
                document
                  .querySelector('#work')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group flex items-center justify-center gap-3 px-6 py-3.5 rounded-md font-medium text-sm transition-all duration-300"
              style={{
                background: 'var(--ink)',
                color: 'var(--canvas)',
                fontFamily: 'var(--font-dm)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--gold)'
                e.currentTarget.style.color = 'var(--canvas)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--ink)'
                e.currentTarget.style.color = 'var(--canvas)'
              }}
            >
              View Selected Work
              <svg
                width="14"
                height="14"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>

            <a
              href="mailto:arseny@example.com"
              className="flex items-center justify-center px-6 py-3.5 rounded-md text-sm transition-all duration-300"
              style={{
                border: '1px solid var(--border-strong)',
                color: 'var(--ink-muted)',
                fontFamily: 'var(--font-dm)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--ink)'
                e.currentTarget.style.borderColor = 'var(--ink-muted)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--ink-muted)'
                e.currentTarget.style.borderColor = 'var(--border-strong)'
              }}
            >
              Get in touch
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="container-tight pb-8"
      >
        <div
          className="flex items-center justify-between pt-6"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div className="flex items-center gap-6">
            {['Figma', 'Framer', 'Notion', 'Linear'].map((tool) => (
              <span
                key={tool}
                className="text-xs"
                style={{
                  color: 'var(--ink-faint)',
                  fontFamily: 'var(--font-dm-mono)',
                  letterSpacing: '0.06em',
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="flex items-center gap-2.5"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span
              className="text-xs"
              style={{
                color: 'var(--ink-faint)',
                fontFamily: 'var(--font-dm-mono)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Scroll
            </span>
            <svg
              width="14"
              height="14"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              style={{ color: 'var(--ink-faint)' }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
