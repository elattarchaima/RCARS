'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './LogoIntro.css'

export default function LogoIntro({ onComplete }) {
  const [phase, setPhase] = useState('in')

  useEffect(() => {
    // 1.4s fade-in → 2s hold → fade-out
    const holdTimer = setTimeout(() => setPhase('hold'), 1400)
    const outTimer = setTimeout(() => setPhase('out'), 3400)
    const doneTimer = setTimeout(() => onComplete(), 4300)
    return () => {
      clearTimeout(holdTimer)
      clearTimeout(outTimer)
      clearTimeout(doneTimer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {phase !== 'out' ? (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ backgroundColor: '#000000' }}
        >
          {/* Radial white glow — bright light behind logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 45% 40% at 50% 42%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.06) 30%, transparent 65%)',
            }}
          />

          {/* Logo mark — scale up & fade in */}
          <motion.div
            initial={{ opacity: 0, scale: 0.72 }}
            animate={
              phase === 'in'
                ? { opacity: 1, scale: 1 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative w-48 h-48 mb-8"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Novalear"
              className="w-full h-full object-contain"
              style={{
                opacity: 0.95,
                filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.3)) drop-shadow(0 0 60px rgba(255,255,255,0.15))',
              }}
            />

            {/* Pulsing silver halo during hold */}
            {phase === 'hold' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.35, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.08) 40%, transparent 68%)',
                }}
              />
            )}
          </motion.div>

          {/* Wordmark */}
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.65em' }}
            animate={{ opacity: 1, letterSpacing: '0.48em' }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
            className="font-sans text-sm font-light uppercase"
            style={{ color: 'rgba(192,192,192,0.85)' }}
          >
            RCARS
          </motion.p>

          {/* Silver rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.55 }}
            className="mt-5 h-px w-20 origin-left"
            style={{
              background: 'linear-gradient(to right, transparent, #C0C0C0, transparent)',
            }}
          />

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-6 font-sans text-[9px] tracking-[0.45em] uppercase"
            style={{ color: 'rgba(192,192,192,0.4)' }}
          >
            Car Rental
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
