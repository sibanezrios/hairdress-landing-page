'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function HairdressBeforeAfter() {
  return (
    <section id="transformaciones" style={{ background: '#FAFAF8' }}>
      {/* Header */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '64px 28px 40px', borderBottom: '1px solid rgba(26,16,8,0.09)' }}>
        <motion.h2
          style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#1A1008', lineHeight: 1, letterSpacing: '-0.02em', textTransform: 'uppercase' }}
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          Transformaciones
        </motion.h2>
      </div>

      {/* Two transformation pairs */}
      <div className="grid md:grid-cols-2 gap-px" style={{ background: 'rgba(26,16,8,0.09)' }}>

        {/* Corrección de color */}
        <motion.div className="flex flex-col" style={{ background: '#FAFAF8', overflow: 'hidden' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}>
          <div className="relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
            <Image src="/images/siad-correc-ab.jpg" alt="Corrección de color — Siad Studios" fill
              className="object-cover" style={{ objectPosition: 'center center' }}
              sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </motion.div>

        {/* Cambio de color */}
        <motion.div className="flex flex-col" style={{ background: '#FAFAF8', overflow: 'hidden' }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.1 }}>
          <div className="relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
            <Image src="/images/siad-avellana-ab.jpg" alt="Cambio de color rubia a avellana — Siad Studios" fill
              className="object-cover" style={{ objectPosition: 'center center' }}
              sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
