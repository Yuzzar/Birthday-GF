import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import PageWrapper from '../components/ui/PageWrapper'
import NextStageButton from '../components/ui/NextStageButton'
import { useStore } from '../store/useStore'
import { BIRTHDAY } from '../data/content'

function launchConfetti() {
  const end = Date.now() + 4000
  const colors = ['#FFB7C5', '#FF8FAB', '#BDE0FF', '#AED6F1', '#FFD700', '#FFCCD5']

  function shoot() {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    })
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    })
    if (Date.now() < end) requestAnimationFrame(shoot)
  }
  shoot()

  // Big center burst
  confetti({
    particleCount: 150,
    spread: 100,
    origin: { x: 0.5, y: 0.4 },
    colors,
    scalar: 1.2,
  })
}

const MESSAGES = [
  '🌸 Ciee makin dewasa aja nih...',
  '🦋 Semoga di umur 22 ini, semua yang kamu semogakan cepet kejadian ya.',
  '💙 Tetep jadi Wulan yang ceria dan baik hati.',
  '✨ Aku bakal selalu ada buat dukung kamu.',
  '💕 Happy Birthday, Sayang!',
]

export default function Surprise() {
  const { setSurpriseShown } = useStore()
  const hasLaunched = useRef(false)

  useEffect(() => {
    if (!hasLaunched.current) {
      hasLaunched.current = true
      setTimeout(launchConfetti, 500)
      setSurpriseShown()
    }
  }, [setSurpriseShown])

  return (
    <PageWrapper>
      <div className="min-h-screen bg-dream flex flex-col items-center justify-center px-6 pt-10 pb-24 relative overflow-hidden">
        {/* Floating bg elements */}
        {['🌸', '🦋', '💕', '✨', '🌷', '💖', '⭐', '🎀'].map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-3xl md:text-4xl pointer-events-none select-none"
            style={{
              left: `${10 + (i % 4) * 25}%`,
              top: `${5 + Math.floor(i / 4) * 45}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, i % 2 === 0 ? 15 : -15, 0],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
          >
            {emoji}
          </motion.span>
        ))}

        {/* Main card */}
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
          className="glass rounded-3xl p-8 md:p-14 max-w-xl w-full text-center shadow-2xl relative z-10"
        >
          {/* Animated heart */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="text-7xl md:text-8xl mb-6"
          >
            🎉
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-dancing text-4xl md:text-6xl font-bold text-[#C25E7A] glow-pink mb-2"
          >
            Happy Birthday!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="font-dancing text-2xl md:text-3xl text-[#3A5A8C] mb-6"
          >
            {BIRTHDAY.name}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
            className="bg-gradient-to-r from-[#FFB7C5] to-[#BDE0FF] rounded-2xl p-4 mb-6"
          >
            <p className="font-dancing text-3xl font-bold text-white">
              🎂 {BIRTHDAY.age} Tahun 🎂
            </p>
          </motion.div>

          {/* Rotating messages */}
          <div className="flex flex-col gap-2 mb-8">
            {MESSAGES.map((msg, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + i * 0.15 }}
                className="text-sm md:text-base text-[#3A5A8C]"
              >
                {msg}
              </motion.p>
            ))}
          </div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="flex flex-col gap-4 items-center"
          >
            <button onClick={launchConfetti} className="btn-primary">
              🎊 Lagi! Lagi! (Confetti lagi)
            </button>
            <NextStageButton to="/cake" label="🎂 Waktunya Tiup Lilin!" delay={0.3} />
          </motion.div>
        </motion.div>
      </div>
    </PageWrapper>
  )
}
