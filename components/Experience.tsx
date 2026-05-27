'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { experience } from '@/lib/data'
import ScrollReveal from './ui/ScrollReveal'

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      id="experience"
      className="section-padding"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="container-tight">

        {/* Label */}
        <ScrollReveal>
          <div className="section-label">Experience</div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">

          {/* Left heading */}
          <div className="lg:col-span-2">
            <ScrollReveal delay={0.1}>
              <h2
                className="text-fluid-section font-display italic"
                style={{ color: 'var(--ink)' }}
              >
                Where I've
                <br />
                <span style={{ color: 'var(--gold)' }}>worked</span>
              </h2>
            </ScrollReveal>
          </div>

          {/* Right timeline */}
          <div className="lg:col-span-3" ref={ref}>
            <div className="relative pl-6 space-y-0">
              {/* Animated timeline line */}
              <motion.div
                className="absolute left-0 top-2 bottom-0 w-px origin-top"
                style={{ background: 'linear-gradient(to bottom, var(--gold), transparent)' }}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              />

              {experience.map((job, i) => (
                <motion.div
                  key={job.company}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.3 + i * 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative pb-12 last:pb-0"
                >
                  {/* Dot */}
                  <div
                    className="absolute -left-6 top-1.5 w-2.5 h-2.5 rounded-full border-2"
                    style={{
                      background: 'var(--canvas)',
                      borderColor: 'var(--gold)',
                    }}
                  />

                  <div
                    className="p-6 rounded-xl transition-all duration-400"
                    style={{
                      background: 'var(--canvas-surface)',
                      border: '1px solid var(--border)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-strong)'
                      e.currentTarget.style.background = 'var(--canvas-elevated)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'var(--canvas-surface)'
                    }}
                  >
                    {/* Header row */}
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3
                          className="text-base font-medium mb-0.5"
                          style={{ color: 'var(--ink)' }}
                        >
                          {job.company}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--gold)' }}>
                          {job.role}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p
                          className="text-xs"
                          style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.06em' }}
                        >
                          {job.duration}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: 'var(--ink-faint)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.06em' }}
                        >
                          {job.location}
                        </p>
                      </div>
                    </div>

                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {job.tags.map((tag) => (
                        <span key={tag} className="tag" style={{ fontSize: '10px', padding: '3px 10px' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
