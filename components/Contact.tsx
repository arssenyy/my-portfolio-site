'use client'

import { motion } from 'framer-motion'
import { socials } from '@/lib/data'
import ScrollReveal from './ui/ScrollReveal'

export default function Contact() {
  const year = new Date().getFullYear()

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      {/* Ambient gradient */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px]"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, var(--gold-glow) 0%, transparent 70%)',
        }}
      />

      <div className="container-tight relative z-10">

        <ScrollReveal>
          <div className="section-label">Let's talk</div>
        </ScrollReveal>

        {/* Big CTA text */}
        <ScrollReveal delay={0.1}>
          <h2
            className="text-fluid-section font-display italic mb-6"
            style={{ color: 'var(--ink)' }}
          >
            Ready to build
            <br />
            something{' '}
            <span style={{ color: 'var(--gold)' }}>great</span>
            {' '}together?
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p
            className="text-fluid-body max-w-md mb-12"
            style={{ color: 'var(--ink-muted)' }}
          >
            I&apos;m currently available for freelance projects, full-time roles,
            and design consultancy. Whether you have a defined brief or a fuzzy
            idea — I&apos;m happy to start a conversation.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap gap-4 mb-20">
            <a
              href="mailto:arseny@example.com"
              className="group inline-flex items-center gap-3 px-6 py-4 rounded-md font-medium transition-all duration-300"
              style={{
                background: 'var(--gold)',
                color: 'var(--canvas)',
                fontFamily: 'var(--font-dm)',
                fontSize: '15px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--ink)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--gold)'
              }}
            >
              arseny@example.com
              <svg
                width="16"
                height="16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            <a
              href="#"
              className="inline-flex items-center px-6 py-4 rounded-md text-sm transition-all duration-300"
              style={{
                border: '1px solid var(--border-strong)',
                color: 'var(--ink-muted)',
                fontFamily: 'var(--font-dm)',
                fontSize: '15px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--gold)'
                e.currentTarget.style.color = 'var(--gold)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-strong)'
                e.currentTarget.style.color = 'var(--ink-muted)'
              }}
            >
              Book a call
            </a>
          </div>
        </ScrollReveal>

        {/* Footer row */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {/* Copyright */}
          <p
            className="text-xs"
            style={{ color: 'var(--ink-faint)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.06em' }}
          >
            © {year} Arseny. All rights reserved.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-6">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                className="text-xs transition-colors duration-200 underline-hover"
                style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.07em', textTransform: 'uppercase' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ink)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-muted)')}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.name}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2 text-xs transition-all duration-200"
            style={{ color: 'var(--ink-faint)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.07em', textTransform: 'uppercase' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ink-muted)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-faint)')}
          >
            <svg
              width="12"
              height="12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
            Top
          </button>
        </div>

      </div>
    </section>
  )
}
