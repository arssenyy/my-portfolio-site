# Portfolio — Premium Product Designer Portfolio

A minimal, editorial-style product design portfolio built with Next.js 14, Tailwind CSS, and Framer Motion. Inspired by the reference Framer site but elevated with improved consistency, responsiveness, accessibility, and motion design.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css         # Design system, tokens, animations
│   ├── layout.tsx          # Root layout, fonts, metadata
│   └── page.tsx            # Page composition
│
├── components/
│   ├── Navigation.tsx      # Sticky nav with smart scroll + theme toggle
│   ├── Hero.tsx            # Full-screen hero section
│   ├── Work.tsx            # Projects grid section
│   ├── ProjectCard.tsx     # Animated project card
│   ├── About.tsx           # Bio + tools + hobbies
│   ├── Experience.tsx      # Animated timeline
│   ├── Skills.tsx          # Skill pills + stats bar
│   ├── Contact.tsx         # CTA + footer
│   └── ui/
│       └── ScrollReveal.tsx  # Reusable scroll animation primitives
│
├── lib/
│   └── data.ts             # All portfolio content (projects, experience, skills)
│
├── tailwind.config.js      # Design tokens, colors, typography
├── next.config.js          # Image domains
└── tsconfig.json
```

---

## 🎨 Design System

### Typography
| Token | Font | Usage |
|-------|------|-------|
| `font-display` | Instrument Serif (italic) | Headlines, display text |
| `font-sans` | DM Sans | Body text, UI |
| `font-mono` | DM Mono | Labels, tags, meta |

### Fluid Type Scale
```css
.text-fluid-hero    /* clamp(3.2rem, 9.5vw, 8.5rem) */
.text-fluid-section /* clamp(2.4rem, 5.5vw, 5rem) */
.text-fluid-card    /* clamp(1.4rem, 2.8vw, 2.2rem) */
.text-fluid-body    /* clamp(0.95rem, 1.5vw, 1.05rem) */
```

### Colors (CSS Variables)
```css
--canvas         /* #0A0A0A  — page background */
--canvas-surface /* #111111  — card backgrounds */
--canvas-elevated /* #181818 — elevated surfaces */
--ink            /* #F0EEE9  — primary text */
--ink-muted      /* #888888  — secondary text */
--ink-faint      /* #333333  — tertiary / disabled */
--gold           /* #C4A97A  — accent color */
--border         /* rgba(255,255,255,0.07) */
--border-strong  /* rgba(255,255,255,0.14) */
```

### Spacing
8px base grid. Use Tailwind utilities: `p-2` (16px), `p-4` (32px), `p-8` (64px), etc.

### Easing Curves
```css
--expo-out:   cubic-bezier(0.16, 1, 0.3, 1)    /* snappy reveal */
--quart-inout: cubic-bezier(0.76, 0, 0.24, 1)  /* smooth in-out */
--spring:     cubic-bezier(0.34, 1.56, 0.64, 1) /* springy */
```

---

## ✏️ Customization

### 1. Update your content
Edit `lib/data.ts` — all portfolio content lives here:
- Projects (title, description, image, tags)
- Experience (company, role, duration, description)
- Skills list
- Tools
- Social links

### 2. Add your projects images
Replace the Unsplash URLs in `lib/data.ts` with your own project screenshots.
Images are served via `next/image` with lazy loading and optimization.

### 3. Update personal info
- Name, email: Search and replace `Arseny` and `arseny@example.com`
- CV download: Add your CV to `public/cv.pdf`
- Portrait: Replace the gradient placeholder in `About.tsx` with `<Image>` pointing to your photo

### 4. Theme colors
Change the accent color in `app/globals.css`:
```css
--gold: #C4A97A;  /* Replace with your brand color */
```

---

## 🎬 Motion System

All animations use Framer Motion with the `expo-out` easing curve for a premium feel.

### Scroll Reveals
```tsx
// Simple fade-up on scroll
<ScrollReveal delay={0.1}>
  <YourComponent />
</ScrollReveal>

// Staggered children
<StaggerContainer staggerDelay={0.12}>
  <StaggerItem><Card1 /></StaggerItem>
  <StaggerItem><Card2 /></StaggerItem>
</StaggerContainer>
```

### Animation Principles
- **Opacity + Y translate**: All reveals use subtle y movement (24–40px)
- **Scale**: Only on card images (1.04x on hover) — never on layout
- **Duration**: 0.5s–0.9s depending on element size
- **Stagger**: 0.12–0.15s between siblings
- **Trigger**: 60–80px before element enters viewport

---

## 🌗 Dark / Light Mode

Toggle via the sun/moon button in the nav. Managed by adding `.dark` or `.light` class to `<html>`.

To default to light mode, change `app/layout.tsx`:
```tsx
<html lang="en" className="light">  {/* was "dark" */}
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout changes |
|------------|-------|----------------|
| Mobile | < 768px | Single column, mobile nav |
| Tablet | 768–1024px | 2-col where appropriate |
| Desktop | > 1024px | Full multi-column layouts |

---

## ⚡ Performance

- `next/image` with lazy loading + size hints
- Font preconnect in layout head
- CSS-only grain texture animation (no JS)
- `useInView` with `once: true` — animations fire once only
- No heavy third-party dependencies

---

## 🔧 Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Next.js | 14 | Framework, App Router |
| React | 18 | UI library |
| Tailwind CSS | 3.4 | Utility styling |
| Framer Motion | 11 | Animations |
| TypeScript | 5 | Type safety |

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

Made with care. Replace the placeholder content with your own work and ship it.
