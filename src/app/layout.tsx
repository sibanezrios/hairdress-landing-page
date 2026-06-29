import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Siad Studios | Colorista · Terapista Capilar',
  description: 'Colorista y terapista capilar. Calle 86 #65-09, Villa Carolina. WhatsApp: 3002724118.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={spaceGrotesk.variable}>
      <body
        style={{
          '--font-body': 'var(--font-heading)',
          '--color-bg': '#F8F5F1',
          '--color-surface': '#EDE5D8',
          '--color-card': '#FAF8F4',
          '--color-accent': '#C4A882',
          '--color-accent-dark': '#A08260',
          '--color-text': '#1A1008',
          '--color-muted': 'rgba(26,16,8,0.45)',
          '--color-border': 'rgba(26,16,8,0.09)',
        } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  )
}
