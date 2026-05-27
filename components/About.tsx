'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { skills, tools, hobbies } from '@/lib/data'
import ScrollReveal, { StaggerContainer, StaggerItem } from './ui/ScrollReveal'

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="container-tight">

        {/* Label */}
        <ScrollReveal>
          <div className="section-label">About</div>
        </ScrollReveal>

        {/* Main grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">

          {/* Left — Bio */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={0.05}>
              <h2
                className="text-fluid-section font-display italic mb-10"
                style={{ color: 'var(--ink)' }}
              >
                Designing with{' '}
                <span style={{ color: 'var(--gold)' }}>purpose</span>,<br />
                built for people
              </h2>
            </ScrollReveal>

            <div className="space-y-5 mb-10">
              {[
                "Hello, I'm Arseny — a Product Designer with 5 years of experience crafting digital products at the intersection of clarity and craft.",
                "I've worked on projects across SaaS, E-commerce, Healthcare, and Developer Tools. My process covers the full design cycle: from early research and competitive analysis through user flow architecture, design systems, and micro-animations.",
                "I help businesses navigate design challenges through user interviews, usability testing, and research — translating complexity into experiences that feel effortless.",
              ].map((para, i) => (
                <ScrollReveal key={i} delay={0.1 + i * 0.08}>
                  <p
                    className="text-fluid-body"
                    style={{ color: i === 0 ? 'var(--ink)' : 'var(--ink-muted)', fontWeight: i === 0 ? 400 : 300 }}
                  >
                    {para}
                  </p>
                </ScrollReveal>
              ))}
            </div>

            {/* Download CV */}
            <ScrollReveal delay={0.35}>
              <a
                href="/cv.pdf"
                download
                className="group inline-flex items-center gap-3 px-5 py-3 rounded-md text-sm transition-all duration-300"
                style={{
                  border: '1px solid var(--border-strong)',
                  color: 'var(--ink-muted)',
                  fontFamily: 'var(--font-dm-mono)',
                  fontSize: '11px',
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--gold)'
                  e.currentTarget.style.color = 'var(--gold)'
                  e.currentTarget.style.background = 'var(--gold-glow)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-strong)'
                  e.currentTarget.style.color = 'var(--ink-muted)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
                Download CV
              </a>
            </ScrollReveal>

            {/* Hobbies */}
            <ScrollReveal delay={0.45} className="mt-10">
              <p
                className="text-xs mb-4"
                style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.1em', textTransform: 'uppercase' }}
              >
                Outside work
              </p>
              <div className="flex flex-wrap gap-3">
                {hobbies.map((h) => (
                  <div
                    key={h.name}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg"
                    style={{ background: 'var(--canvas-elevated)', border: '1px solid var(--border)' }}
                  >
                    <span className="text-base">{h.emoji}</span>
                    <span className="text-sm" style={{ color: 'var(--ink-muted)' }}>{h.name}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Portrait + Tools */}
          <div className="lg:col-span-2">
            {/* Portrait */}
            <ScrollReveal delay={0.2}>
              <div
                className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-8"
                style={{ background: 'var(--canvas-elevated)', border: '1px solid var(--border)' }}
              >
                {/* Gradient placeholder portrait */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                  }}
                />
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ background: 'radial-gradient(circle at 50% 30%, rgba(196,169,122,0.15) 0%, transparent 60%)' }}
                >
                  <div
                    className="text-8xl font-display italic opacity-20"
                    style={{ color: 'var(--gold)' }}
                  >
                    A
                  </div>
                </div>
                {/* Location tag */}
                <div
                  className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-md"
                  style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
                >
                  <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ color: 'var(--gold)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <span style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-dm-mono)', fontSize: '10px', letterSpacing: '0.06em' }}>
                    Remote / Worldwide
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Tools grid */}
            <ScrollReveal delay={0.3}>
              <p
                className="text-xs mb-4"
                style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-dm-mono)', letterSpacing: '0.1em', textTransform: 'uppercase' }}
              >
                Modern Stack
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex flex-col items-center justify-center p-4 rounded-lg cursor-default transition-all duration-300"
                    style={{
                      background: 'var(--canvas-elevated)',
                      border: '1px solid var(--border)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--gold)'
                      e.currentTarget.style.background = 'var(--gold-glow)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'var(--canvas-elevated)'
                    }}
                  >
                    <span
                      className="text-xs font-semibold mb-1"
                      style={{ fontFamily: 'var(--font-dm-mono)', color: 'var(--gold)', letterSpacing: '0.05em' }}
                    >
                      {tool.abbr}
                    </span>
                    <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
