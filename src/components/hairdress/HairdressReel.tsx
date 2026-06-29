'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function HairdressReel() {
  return (
    <section style={{ background: '#1C0F08', padding: '80px 28px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '64px' }}>

        {/* Heading above */}
        <motion.div style={{ textAlign: 'center' }}
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '0.18em', color: '#C9A87C', textTransform: 'uppercase', marginBottom: '14px' }}>
            Manos mágicas
          </p>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#FAFAF8', lineHeight: 1, letterSpacing: '-0.025em', textTransform: 'uppercase' }}>
            Un cambio hermoso.
          </h2>
        </motion.div>

        {/* Video + text side by side */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 w-full">

          {/* Portrait video — like a reel/phone */}
          <motion.div
            style={{ flexShrink: 0, width: '240px', aspectRatio: '9/16', borderRadius: '32px', overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.5)', position: 'relative' }}
            initial={{ opacity: 0, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <video
              src="/images/siad-correc.mp4"
              autoPlay muted loop playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </motion.div>

          {/* Text */}
          <motion.div style={{ flex: 1 }}
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '1.05rem', color: 'rgba(250,250,248,0.6)', lineHeight: 1.75, marginBottom: '32px', maxWidth: '380px' }}>
              Cada transformación es una historia. El color que siempre quisiste, con el cuidado que tu cabello merece.
            </p>
            <a href="https://wa.me/573002724118" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', background: '#C9A87C', color: '#1C0F08', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '100px', transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#E0C09A')}
              onMouseLeave={e => (e.currentTarget.style.background = '#C9A87C')}>
              Quiero mi cambio <ArrowRight size={13} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
