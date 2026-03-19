import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BIRTHDAY } from '../data/content'

// ─── Star field (CSS-only, 70 stars) ───────────────────────────────────────
const STARS = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: 1 + Math.random() * 2.5,
  delay: Math.random() * 4,
  dur: 2 + Math.random() * 3,
}))

function getTimeLeft() {
  const now = Date.now()
  const target = BIRTHDAY.date.getTime()
  const diff = Math.max(0, target - now)
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  }
}

function Digit({ value, label }: { value: number; label: string }) {
  const str = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        key={str}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative w-20 md:w-28 h-20 md:h-28 rounded-2xl flex items-center justify-center text-4xl md:text-6xl font-bold text-white select-none"
        style={{
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: '0 8px 32px rgba(194,94,122,0.25), inset 0 1px 0 rgba(255,255,255,0.15)',
          fontFamily: "'Poppins', monospace",
        }}
      >
        {str}
        {/* glass shine */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
        </div>
      </motion.div>
      <span className="text-xs md:text-sm tracking-widest uppercase text-white/50 font-medium">
        {label}
      </span>
    </div>
  )
}

interface Props {
  onUnlocked: () => void
}

export default function CountdownLock({ onUnlocked }: Props) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)
  const [tapCount, setTapCount] = useState(0)
  const [showBypass, setShowBypass] = useState(false)
  const [unlocking, setUnlocking] = useState(false)

  // Update countdown every second
  useEffect(() => {
    if (timeLeft.done) return
    const id = setInterval(() => {
      const t = getTimeLeft()
      setTimeLeft(t)
      if (t.done) clearInterval(id)
    }, 1000)
    return () => clearInterval(id)
  }, [timeLeft.done])

  // Auto-unlock when done
  useEffect(() => {
    if (timeLeft.done && !unlocking) {
      handleUnlock()
    }
  }, [timeLeft.done])

  const handleUnlock = useCallback(() => {
    if (unlocking) return
    setUnlocking(true)
    setTimeout(() => onUnlocked(), 2200)
  }, [unlocking, onUnlocked])

  // Hidden bypass: tap/click "Wulan" name 3x
  function handleNameTap() {
    const next = tapCount + 1
    setTapCount(next)
    if (next >= 3) {
      setShowBypass(true)
      setTapCount(0)
    }
  }

  // Floating particles for the unlock animation
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 300,
    y: -(100 + Math.random() * 400),
    emoji: ['🌸', '💕', '✨', '🦋', '🌷', '⭐'][i % 6],
    delay: Math.random() * 0.8,
  }))

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden select-none"
      style={{ background: 'linear-gradient(160deg, #0f0c1d 0%, #1a0e2e 35%, #2d1052 60%, #0d1f3c 100%)' }}
    >
      {/* Stars */}
      {STARS.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            opacity: 0.6,
            animation: `star-flicker ${s.dur}s ease-in-out ${s.delay}s infinite alternate`,
          }}
        />
      ))}

      {/* Nebula glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #C25E7A 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #3A5A8C 0%, transparent 70%)', filter: 'blur(50px)' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center gap-8">

        {/* Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', delay: 0.3, bounce: 0.5 }}
          className="text-6xl md:text-8xl"
        >
          🎁
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3"
        >
          <p className="text-white/50 text-sm tracking-widest uppercase">Sabar ya, belum waktunya dibuka 👀</p>
          <p className="font-dancing text-2xl md:text-4xl font-bold text-white/90">
            Spesial untuk:{' '}
            <span
              className="text-[#FF8FAB] cursor-pointer hover:text-[#FFB7C5] transition-colors"
              onClick={handleNameTap}
              title=""
            >
              {BIRTHDAY.name}
            </span>
          </p>
          <p className="text-white/40 text-sm">
            Tunggu sampai 20 Maret 2026, 00:00 WIB ya!
          </p>
        </motion.div>

        {/* Countdown digits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex items-end gap-4 md:gap-6"
        >
          <Digit value={timeLeft.days} label="Hari" />
          <span className="text-3xl md:text-5xl text-white/40 font-bold mb-8">:</span>
          <Digit value={timeLeft.hours} label="Jam" />
          <span className="text-3xl md:text-5xl text-white/40 font-bold mb-8">:</span>
          <Digit value={timeLeft.minutes} label="Menit" />
          <span className="text-3xl md:text-5xl text-white/40 font-bold mb-8">:</span>
          <Digit value={timeLeft.seconds} label="Detik" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-white/40 text-sm max-w-xs"
        >
          Bentar lagi kok, tungguin ya! ✨
        </motion.p>

        {/* Hidden bypass button — appears after tapping name 3x */}
        <AnimatePresence>
          {showBypass && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleUnlock}
              className="px-6 py-2 rounded-full text-sm text-white/70 border border-white/20 hover:border-white/40 hover:text-white transition-all"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              🔓 Buka Preview
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Unlock overlay animation */}
      <AnimatePresence>
        {unlocking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #1a0e2e 0%, #2d1052 50%, #0f0c1d 100%)' }}
          >
            {/* Particle burst */}
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ x: p.x, y: p.y, scale: [0, 1.5, 0.8], opacity: [1, 1, 0] }}
                transition={{ duration: 1.6, delay: p.delay, ease: 'easeOut' }}
                className="absolute text-2xl md:text-3xl pointer-events-none"
              >
                {p.emoji}
              </motion.span>
            ))}

            {/* Center message */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
              className="text-center z-10 space-y-4"
            >
              <p className="text-5xl md:text-7xl">🌸</p>
              <p className="font-dancing text-3xl md:text-5xl font-bold text-white">
                Happy Birthday, Wulan! 🎉
              </p>
              <p className="text-white/60 text-sm">Lagi nyiapin kadonya...</p>
            </motion.div>

            {/* White flash at end */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 0, 1] }}
              transition={{ duration: 2.2, times: [0, 0.7, 0.85, 1] }}
              className="absolute inset-0 bg-white pointer-events-none"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS for star flicker */}
      <style>{`
        @keyframes star-flicker {
          from { opacity: 0.2; transform: scale(0.8); }
          to   { opacity: 0.9; transform: scale(1.3); }
        }
      `}</style>
    </div>
  )
}
