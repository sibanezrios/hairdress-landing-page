'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function HairdressHero() {
  return (
    <section style={{ background: '#FAFAF8', minHeight: '100svh', display: 'flex', flexDirection: 'column', paddingTop: '56px' }}>

      {/* ── HERO: TEXT LEFT, VIDEO RIGHT ── */}
      <div className="flex flex-col md:flex-row" style={{ flex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '60px 28px', alignItems: 'center', gap: '48px', justifyContent: 'space-between' }}>

        {/* LEFT — text content */}
        <motion.div style={{ flex: 1, maxWidth: '440px' }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>

          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2.6rem, 5.5vw, 5.5rem)', color: '#1C0F08', lineHeight: 0.92, letterSpacing: '-0.025em', textTransform: 'uppercase', marginBottom: '24px' }}>
            Siad<br />Studios
          </h1>

          <div style={{ height: '2px', width: '48px', background: '#C9A87C', borderRadius: '100px', marginBottom: '28px' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '36px' }}>
            {[
              { val: '300 272 4118', href: 'https://wa.me/573002724118', size: '0.85rem', weight: 600 },
              { val: '@siadstudios', href: 'https://instagram.com/siadstudios', size: '0.85rem', weight: 600 },
              { val: 'Calle 86 #65-09, 2do piso, Villa Carolina', href: 'https://maps.google.com/?q=Calle+86+%2365-09+Villa+Carolina+Barranquilla+Colombia', size: '0.8rem', weight: 500 },
            ].map(({ val, href, size, weight }) => (
              <a key={val} href={href} target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: 'var(--font-heading)', fontWeight: weight, fontSize: size, color: '#C9A87C', transition: 'opacity 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.65')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                {val}
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '48px' }}>
            <a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px 28px', background: '#1C0F08', color: '#FAFAF8', fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '100px', transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#3A2010')}
              onMouseLeave={e => (e.currentTarget.style.background = '#1C0F08')}>
              Reservar cita <ArrowRight size={13} />
            </a>
            <a href="#services"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '14px 28px', color: 'rgba(28,15,8,0.4)', fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '100px', border: '1px solid rgba(28,15,8,0.14)', transition: 'border-color 0.2s, color 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#C9A87C'; (e.currentTarget as HTMLElement).style.color = '#C9A87C'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(28,15,8,0.14)'; (e.currentTarget as HTMLElement).style.color = 'rgba(28,15,8,0.4)'; }}>
              Ver servicios
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '32px', paddingTop: '28px', borderTop: '1px solid rgba(28,15,8,0.08)' }}>
            {[['+500', 'Clientas'], ['5★', 'Valoración'], ['8 años', 'Experiencia']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.5rem', color: '#1C0F08', letterSpacing: '-0.02em' }}>{n}</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '0.65rem', color: 'rgba(28,15,8,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '4px' }}>{l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — portrait video */}
        <motion.div style={{ flexShrink: 0, width: 'min(240px, 42vw)', aspectRatio: '9/16', borderRadius: '28px', overflow: 'hidden', boxShadow: '0 32px 64px rgba(28,15,8,0.18)' }}
          initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
          <video
            src="/images/siad-reel.mp4"
            autoPlay muted loop playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </motion.div>
      </div>
    </section>
  )
}
