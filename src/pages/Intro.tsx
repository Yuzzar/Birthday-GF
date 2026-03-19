import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { BIRTHDAY } from '../data/content'

const STARS = Array.from({ length: 90 }, (_, i) => ({
  id: i,
  left: `${(i * 7.3 + 3) % 100}%`,
  top: `${(i * 11.7 + 5) % 100}%`,
  size: (i % 3) + 1.5,
  delay: (i * 0.13) % 4,
  duration: ((i % 5) * 0.4) + 1.5,
}))

export default function Intro() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState<'stars' | 'untuk' | 'name' | 'ready'>('stars')
  const [displayedName, setDisplayedName] = useState('')
  const name = BIRTHDAY.name

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('untuk'), 2000)
    const t2 = setTimeout(() => setPhase('name'), 3400)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  useEffect(() => {
    if (phase !== 'name') return
    setDisplayedName('')
    let i = 0
    const id = setInterval(() => {
      i++
      setDisplayedName(name.slice(0, i))
      if (i >= name.length) {
        clearInterval(id)
        setTimeout(() => setPhase('ready'), 1000)
      }
    }, 100)
    return () => clearInterval(id)
  }, [phase, name])

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ background: 'radial-gradient(ellipse at center, #0D0520 0%, #050010 100%)' }}>

      {/* Stars */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
          animate={{ opacity: [0.1, 0.85, 0.1] }}
          transition={{ duration: star.duration, repeat: Infinity, delay: star.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Soft nebula glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF8FAB]/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#BDE0FF]/8 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C25E7A]/5 rounded-full blur-[80px]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-8">
        {/* "Untuk..." subtitle */}
        <AnimatePresence>
          {(phase === 'untuk' || phase === 'name' || phase === 'ready') && (
            <motion.p
              key="untuk"
              initial={{ opacity: 0, letterSpacing: '0.3em' }}
              animate={{ opacity: phase === 'untuk' ? 0.9 : 0.45, letterSpacing: '0.5em' }}
              transition={{ duration: 1.2 }}
              className="text-[#FFB7C5] text-sm md:text-base tracking-[0.5em] uppercase font-light mb-8"
            >
              ✨ &nbsp; Khusus buat &nbsp; ✨
            </motion.p>
          )}
        </AnimatePresence>

        {/* Name typewriter */}
        <AnimatePresence>
          {(phase === 'name' || phase === 'ready') && (
            <motion.h1
              key="name"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="font-dancing font-bold leading-tight"
              style={{
                fontSize: 'clamp(3rem, 10vw, 6rem)',
                color: '#FFD6E0',
                textShadow:
                  '0 0 20px rgba(255,143,171,0.9), 0 0 50px rgba(255,143,171,0.5), 0 0 100px rgba(255,143,171,0.25)',
              }}
            >
              {displayedName}
              {phase === 'name' && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block ml-1"
                  style={{ color: '#FF8FAB' }}
                >
                  |
                </motion.span>
              )}
            </motion.h1>
          )}
        </AnimatePresence>

        {/* CTA */}
        <AnimatePresence>
          {phase === 'ready' && (
            <motion.div
              key="cta"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="mt-16 flex flex-col items-center gap-5"
            >
              <motion.p
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-[#AED6F1]/70 text-sm tracking-[0.3em] uppercase"
              >
                Ada sesuatu buat kamu nih...
              </motion.p>

              <motion.button
                onClick={() => navigate('/welcome')}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative px-12 py-4 rounded-full font-bold text-[#1a0030] text-lg overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #FFB7C5 0%, #FFD6E0 50%, #BDE0FF 100%)',
                  boxShadow: '0 0 40px rgba(255,183,197,0.6), 0 0 80px rgba(255,183,197,0.2)',
                }}
              >
                Mulai Perjalananmu 🌸
              </motion.button>

              <p className="text-[#FFB7C5]/30 text-xs mt-2">
                Tap untuk buka hadiahnya 🎁
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating petals */}
      {phase === 'ready' && ['🌸', '🌸', '🌸', '✨', '💕'].map((e, i) => (
        <motion.span
          key={i}
          className="absolute text-lg pointer-events-none"
          style={{ left: `${15 + i * 18}%`, bottom: '-10%' }}
          animate={{ y: [0, -window.innerHeight - 100], rotate: [0, 360], opacity: [0, 0.6, 0] }}
          transition={{ duration: 6 + i * 2, delay: i * 1.2, repeat: Infinity, ease: 'linear' }}
        >
          {e}
        </motion.span>
      ))}
    </div>
  )
}
