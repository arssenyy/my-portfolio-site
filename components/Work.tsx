'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import ProjectCard from './ProjectCard'
import { projects } from '@/lib/data'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ui/ScrollReveal'

export default function Work() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px 0px' })

  return (
    <section id="work" className="section-padding">
      <div className="container-tight">

        {/* Section header */}
        <ScrollReveal>
          <div className="section-label">Selected Work</div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex items-end justify-between mb-16 gap-6 flex-wrap">
            <h2
              className="text-fluid-section font-display italic"
              style={{ color: 'var(--ink)' }}
            >
              Recent
              <br />
              <span style={{ color: 'var(--gold)' }}>projects</span>
            </h2>

            <p
              className="max-w-xs text-sm leading-relaxed"
              style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-dm)' }}
            >
              A curated selection of product design work spanning interface design,
              research, and end-to-end product thinking.
            </p>
          </div>
        </ScrollReveal>

        {/* Projects grid */}
        <div ref={ref} className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.8,
                delay: i * 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={project.featured && projects.length % 2 !== 0 && i === projects.length - 1
                ? 'md:col-span-2'
                : ''
              }
            >
              <ProjectCard project={project} index={i} />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.2} className="mt-12 flex justify-center">
          <a
            href="#"
            className="arrow-link"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>View all projects</span>
            <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </ScrollReveal>

      </div>
    </section>
  )
}
