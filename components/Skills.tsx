'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { skills } from '@/lib/data'
import ScrollReveal from './ui/ScrollReveal'

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      id="skills"
      className="section-padding"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="container-tight">

        <ScrollReveal>
          <div className="section-label">Capabilities</div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left */}
          <div>
            <ScrollReveal delay={0.1}>
              <h2
                className="text-fluid-section font-display italic mb-6"
                style={{ color: 'var(--ink)' }}
              >
                What I
                <br />
                <span style={{ color: 'var(--gold)' }}>bring</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p
                className="text-fluid-body max-w-sm"
                style={{ color: 'var(--ink-muted)' }}
              >
                A full-spectrum design practice — from research and strategy
                through execution and delivery. I care deeply about craft at
                every level of the stack.
              </p>
            </ScrollReveal>
          </div>

          {/* Right — Skills */}
          <div ref={ref}>
            <div className="skill-grid">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="tag cursor-default"
                  style={{ fontSize: '11.5px', padding: '6px 14px' }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <ScrollReveal delay={0.3} className="mt-20">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border)', background: 'var(--border)' }}
          >
            {[
              { value: '5+', label: 'Years experience' },
              { value: '30+', label: 'Products shipped' },
              { value: '4', label: 'Industries' },
              { value: '∞', label: 'User interviews' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center py-8 px-4 text-center transition-all duration-300"
                style={{ background: 'var(--canvas-surface)' }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--canvas-elevated)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--canvas-surface)')}
              >
                <span
                  className="block text-3xl font-display italic mb-2"
                  style={{ color: 'var(--gold)' }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-xs"
                  style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.07em', textTransform: 'uppercase' }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </div>
    </section>
  )
}
