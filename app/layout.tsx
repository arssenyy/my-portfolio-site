import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Arseny — Product Designer',
  description:
    'Product Designer with 5 years of experience in SaaS, E-commerce, Healthcare, and Developer Tools. Full design cycle: research, flows, systems, motion.',
  keywords: ['Product Design', 'UX Design', 'UI Design', 'Design Systems', 'Figma', 'Portfolio'],
  openGraph: {
    title: 'Arseny — Product Designer',
    description: 'Product Designer with 5 years of experience.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="grain">
        {children}
      </body>
    </html>
  )
}
