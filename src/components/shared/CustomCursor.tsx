'use client'
import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

type CursorVariant = 'default' | 'hover' | 'text'

export default function CustomCursor() {
  const [variant, setVariant] = useState<CursorVariant>('default')
  const [visible, setVisible] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const x = useSpring(mouseX, { stiffness: 380, damping: 30, mass: 0.3 })
  const y = useSpring(mouseY, { stiffness: 380, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const onVariant = (e: Event) => {
      setVariant((e as CustomEvent<CursorVariant>).detail)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('cursorVariant', onVariant)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('cursorVariant', onVariant)
    }
  }, [visible, mouseX, mouseY])

  const size = variant === 'hover' ? 56 : variant === 'text' ? 72 : 36

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference rounded-full bg-white"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: size, height: size, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-1.5 h-1.5 rounded-full bg-white mix-blend-difference"
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
      />
    </>
  )
}

export function setCursorVariant(v: CursorVariant) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('cursorVariant', { detail: v }))
  }
}
