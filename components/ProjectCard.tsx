'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

interface Project {
  id: number
  title: string
  subtitle: string
  category: string
  year: string
  description: string
  imageUrl: string
  color: string
  tags: string[]
  featured: boolean
  aspectRatio: string
}

export default function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.article
      className="project-card group"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Image area */}
      <div className="project-card-image" style={{ aspectRatio: '16/10', background: project.color }}>
        <motion.div
          className="w-full h-full"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover"
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>

        {/* Overlay */}
        <motion.div
          className="project-overlay"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Featured badge */}
        {project.featured && (
          <div
            className="absolute top-4 left-4 tag"
            style={{
              background: 'var(--gold)',
              color: 'var(--canvas)',
              borderColor: 'var(--gold)',
              fontSize: '10px',
            }}
          >
            Featured
          </div>
        )}

        {/* Category + Year */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <span className="tag" style={{ background: 'rgba(0,0,0,0.5)', borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(8px)' }}>
            {project.category}
          </span>
        </div>

        {/* Arrow on hover */}
        <motion.div
          className="absolute bottom-4 right-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'var(--ink)', color: 'var(--canvas)' }}
          >
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs"
                style={{
                  color: 'var(--gold)',
                  fontFamily: 'var(--font-dm-mono)',
                  letterSpacing: '0.08em',
                }}
              >
                {String(index + 1).padStart(2, '0')} — {project.year}
              </span>
            </div>
            <h3
              className="text-fluid-card font-display italic"
              style={{ color: 'var(--ink)' }}
            >
              {project.title}
            </h3>
            <p
              className="text-base mt-1"
              style={{ color: 'var(--ink-muted)' }}
            >
              {project.subtitle}
            </p>
          </div>
        </div>

        <p
          className="text-sm leading-relaxed mb-4 line-clamp-2"
          style={{ color: 'var(--ink-muted)' }}
        >
          {project.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="tag text-xs py-1 px-2.5">
                {tag}
              </span>
            ))}
          </div>

          <motion.div
            className="arrow-link"
            animate={{ gap: hovered ? '14px' : '8px' }}
            transition={{ duration: 0.25 }}
          >
            <span style={{ fontFamily: 'var(--font-dm-mono)', fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
              View
            </span>
            <svg
              width="12"
              height="12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
              style={{ color: 'var(--ink-muted)' }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </motion.div>
        </div>
      </div>
    </motion.article>
  )
}
