'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

const PHOTOS = [
  { src: '/images/siad-avellana-3.jpg', pos: 'center 20%' },
  { src: '/images/siad-correc-1.jpg', pos: 'center center' },
  { src: '/images/siad-correc-2.jpg', pos: 'center top' },
  { src: '/images/siad-avellana-2.jpg', pos: 'center top' },
  { src: '/images/siad-avellana-1.jpg', pos: 'center center' },
  { src: '/images/siad-avellana-3.jpg', pos: 'center 40%' },
]

export default function HairdressGallery() {
  return (
    <section id="gallery" className="border-t" style={{ background: '#F8F5F1', borderColor: 'rgba(26,16,8,0.09)' }}>
      {/* Header */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '64px 28px 40px', borderBottom: '1px solid rgba(26,16,8,0.09)' }}>
        <motion.h2
          style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: '#1A1008', lineHeight: 1, letterSpacing: '-0.02em', textTransform: 'uppercase' }}
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }}>
          Galería
        </motion.h2>
      </div>

      {/* 3-column grid, tight */}
      <div className="grid grid-cols-2 md:grid-cols-3">
        {PHOTOS.map((p, i) => (
          <motion.div
            key={i}
            className="relative overflow-hidden group"
            style={{ aspectRatio: '1/1', background: '#EDE5D8' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}>
            <Image
              src={p.src} alt="Siad Studios" fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{ objectPosition: p.pos }}
              sizes="(max-width: 768px) 50vw, 33vw"
            />
          </motion.div>
        ))}
      </div>

      <div className="px-6 md:px-10 py-6 flex justify-center">
        <a href="https://instagram.com/siadstudios" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border transition-colors hover:border-[#C9A87C] hover:text-[#C9A87C]"
          style={{ padding: '10px 24px', fontFamily: 'var(--font-heading)', fontWeight: 500, fontSize: '0.68rem', letterSpacing: '0.1em', color: 'rgba(26,16,8,0.65)', textTransform: 'uppercase', borderColor: 'rgba(26,16,8,0.28)', borderRadius: '100px' }}>
          Ver más en Instagram
        </a>
      </div>
    </section>
  )
}
