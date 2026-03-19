import { Suspense, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import PageWrapper from '../components/ui/PageWrapper'
import CakeScene from '../components/3d/CakeScene'
import { useStore } from '../store/useStore'
import { BIRTHDAY } from '../data/content'

function launchFireworks() {
  const colors = ['#FFB7C5', '#FF8FAB', '#BDE0FF', '#FFD700', '#FFCCD5', '#AED6F1']
  const end = Date.now() + 5000

  function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()

  // Big bursts
  ;[0.2, 0.5, 0.8].forEach((x, i) => {
    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 120,
        origin: { x, y: 0.4 },
        colors,
        scalar: 1.5,
        shapes: ['circle', 'square'],
      })
    }, i * 600)
  })
}

const BLOW_STEPS = [
  '💨 Tarik napas panjang... *hirup*',
  '💨💨 Siap-siap... harap tenang dulu!',
  '💨💨💨 TIUPPP!! 🎂',
]

export default function Cake() {
  const [blown, setBlown] = useState(false)
  const [blowStep, setBlowStep] = useState(0)
  const [blowing, setBlowing] = useState(false)
  const [fireworks, setFireworks] = useState(false)
  const { candlesBlown, blowCandles } = useStore()
  const alreadyBlown = useRef(candlesBlown)

  function handleBlow() {
    if (blowing || blown) return
    setBlowing(true)

    let step = 0
    const advance = () => {
      step++
      setBlowStep(step)
      if (step < BLOW_STEPS.length - 1) {
        setTimeout(advance, 900)
      } else {
        setTimeout(() => {
          setBlown(true)
          setBlowing(false)
          blowCandles()
          setTimeout(() => {
            setFireworks(true)
            launchFireworks()
          }, 1500)
        }, 1000)
      }
    }
    setTimeout(advance, 800)
  }

  return (
    <PageWrapper>
      <div className="min-h-screen bg-dream pt-10 pb-24 px-6 flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 mt-4"
        >
          <p className="text-sm tracking-widest uppercase text-[#C25E7A] mb-2">🎂 Grand Finale</p>
          <h1 className="font-dancing text-5xl md:text-6xl font-bold text-[#C25E7A] glow-pink mb-2">
            Tiup Lilin!
          </h1>
          <p className="text-[#3A5A8C]">
            Ada {BIRTHDAY.age} lilin menunggumu, {BIRTHDAY.nickname}! 🕯️
          </p>
        </motion.div>

        {/* 3D Cake */}
        <div className="w-full max-w-sm h-72 md:h-96 relative">
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center text-8xl animate-bounce-slow">
              🎂
            </div>
          }>
            <CakeScene blown={blown} />
          </Suspense>
        </div>

        {/* Blow hint / button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-center max-w-md"
        >
          {!blown ? (
            <div className="glass rounded-3xl p-8">
              <AnimatePresence mode="wait">
                {blowing ? (
                  <motion.p
                    key={blowStep}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-dancing text-3xl text-[#C25E7A] mb-6 min-h-12"
                  >
                    {BLOW_STEPS[blowStep]}
                  </motion.p>
                ) : (
                  <motion.p
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="font-dancing text-2xl text-[#3A5A8C] mb-6"
                  >
                    {alreadyBlown.current
                      ? '🎉 Kamu udah tiup lilin sebelumnya! Mau lagi?'
                      : 'Klik tombol di bawah untuk meniup semua lilin!'}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                onClick={handleBlow}
                disabled={blowing}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={!blowing ? { y: [0, -6, 0] } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="btn-primary text-lg px-10 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {blowing ? '💨 Meniup...' : '💨 Tiup Lilin!'}
              </motion.button>

              <p className="text-xs text-[#3A5A8C]/50 mt-4">
                {BIRTHDAY.age} lilin terbuat dari React Three Fiber 🕯️
              </p>
            </div>
          ) : (
            <AnimatePresence>
              {fireworks ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                  className="glass rounded-3xl p-10 text-center"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-7xl mb-5"
                  >
                    🎊
                  </motion.div>
                  <h2 className="font-dancing text-5xl font-bold text-[#C25E7A] glow-pink mb-3">
                    SELAMAT!
                  </h2>
                  <p className="font-dancing text-3xl text-[#3A5A8C] mb-2">
                    Happy {BIRTHDAY.age}th Birthday
                  </p>
                  <p className="font-dancing text-4xl text-[#C25E7A] mb-6">
                    {BIRTHDAY.name}! 🌸
                  </p>
                  <p className="text-[#3A5A8C] mb-8 max-w-xs mx-auto">
                    Semoga semua impianmu terkabul, selalu sehat, dan bahagia — sekarang & selamanya 💕
                  </p>
                  <div className="flex flex-col gap-3">
                    <Link to="/letter" className="btn-primary">
                      💌 Baca Surat Cintaku
                    </Link>
                    <button
                      onClick={() => window.location.href = '/'}
                      className="text-[#C25E7A] text-sm hover:underline"
                    >
                      🔁 Ulang dari Awal
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <div className="text-6xl animate-bounce-slow">💨</div>
                  <p className="font-dancing text-3xl text-[#C25E7A] mt-3">
                    Semua lilin padam... ✨
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </motion.div>
      </div>
    </PageWrapper>
  )
}
