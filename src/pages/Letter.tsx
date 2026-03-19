import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import PageWrapper from '../components/ui/PageWrapper'
import NextStageButton from '../components/ui/NextStageButton'
import { LOVE_LETTER, BIRTHDAY } from '../data/content'

function TypewriterText({ text, speed = 30, onDone }: { text: string; speed?: number; onDone?: () => void }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const index = useRef(0)

  useEffect(() => {
    setDisplayed('')
    setDone(false)
    index.current = 0

    const id = setInterval(() => {
      if (index.current < text.length) {
        setDisplayed(text.slice(0, index.current + 1))
        index.current++
      } else {
        clearInterval(id)
        setDone(true)
        onDone?.()
      }
    }, speed)

    return () => clearInterval(id)
  }, [text])

  return (
    <span>
      {displayed}
      {!done && <span className="animate-pulse">|</span>}
    </span>
  )
}

export default function Letter() {
  const [phase, setPhase] = useState(0)
  const [heartBurst, setHeartBurst] = useState(false)
  const allParagraphs = [
    LOVE_LETTER.salutation,
    ...LOVE_LETTER.paragraphs,
    `${LOVE_LETTER.closing}\n${LOVE_LETTER.sender}`,
  ]

  function handleHeartBurst() {
    setHeartBurst(true)
    confetti({
      particleCount: 100,
      spread: 120,
      origin: { y: 0.5 },
      colors: ['#FFB7C5', '#FF8FAB', '#FF4D6D', '#FFD700'],
      shapes: ['circle'],
      scalar: 1.2,
    })
    // Second burst
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { x: 0.3, y: 0.5 },
        colors: ['#BDE0FF', '#AED6F1', '#FFB7C5'],
      })
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { x: 0.7, y: 0.5 },
        colors: ['#FFB7C5', '#FFCCD5', '#FFD700'],
      })
    }, 300)
  }

  const isLastPhase = phase >= allParagraphs.length - 1

  return (
    <PageWrapper>
      <div className="min-h-screen bg-dream pt-10 pb-24 px-6 flex flex-col items-center">
        {/* Decorative hearts floating */}
        {['💕', '💙', '💗', '💌', '💖'].map((e, i) => (
          <motion.span
            key={i}
            className="fixed text-2xl pointer-events-none select-none opacity-30"
            style={{ left: `${8 + i * 20}%`, top: `${15 + (i % 2) * 60}%` }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          >
            {e}
          </motion.span>
        ))}

        <div className="max-w-2xl w-full">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <p className="text-sm tracking-widest uppercase text-[#C25E7A] mb-2">💌 Dari Aku</p>
            <h1 className="font-dancing text-5xl font-bold text-[#C25E7A] glow-pink">Baca bentar yuk</h1>
            <p className="text-[#3A5A8C] mt-2">Untuk: {BIRTHDAY.name} 🌸</p>
          </motion.div>

          {/* Letter card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative bg-[#FFFDF8] rounded-3xl shadow-2xl border border-[#FFB7C5]/40 p-8 md:p-12"
            style={{
              backgroundImage:
                'repeating-linear-gradient(transparent, transparent 27px, #F0C8D0 27px, #F0C8D0 28px)',
              boxShadow: '0 20px 60px rgba(255,143,171,0.2)',
            }}
          >
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 text-3xl opacity-30">🌸</div>
            <div className="absolute top-4 right-4 text-3xl opacity-30">🌸</div>
            <div className="absolute bottom-4 left-4 text-3xl opacity-30">💕</div>
            <div className="absolute bottom-4 right-4 text-3xl opacity-30">💕</div>

            <div className="min-h-64 font-serif text-base text-[#3A5A8C] leading-8">
              {allParagraphs.slice(0, phase + 1).map((para, i) => (
                <p key={i} className="mb-4">
                  {i < phase ? (
                    <span>{para}</span>
                  ) : (
                    <TypewriterText
                      text={para}
                      speed={25}
                      onDone={() => {
                        if (!isLastPhase) {
                          setTimeout(() => setPhase((p) => p + 1), 600)
                        }
                      }}
                    />
                  )}
                </p>
              ))}
            </div>

            {/* Signature area */}
            <AnimatePresence>
              {isLastPhase && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 border-t border-[#FFB7C5]/40 pt-6 flex flex-col items-center gap-4"
                >
                  <motion.p
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="font-dancing text-4xl text-[#C25E7A]"
                  >
                    ❤️ dengan sepenuh cinta ❤️
                  </motion.p>

                  <button
                    onClick={handleHeartBurst}
                    className="btn-primary flex items-center gap-2"
                  >
                    <motion.span
                      animate={heartBurst ? { scale: [1, 1.5, 1] } : {}}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                    >
                      💝
                    </motion.span>
                    Tutup Suratnya
                  </button>

                  {heartBurst && (
                    <motion.p
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="font-dancing text-2xl text-[#C25E7A] text-center"
                    >
                      I love you, {BIRTHDAY.nickname}! 💕🌸🦋
                    </motion.p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-6">
            {allParagraphs.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i <= phase ? 'bg-[#C25E7A]' : 'bg-[#FFB7C5]/40'
                }`}
              />
            ))}
          </div>

          {/* Skip button */}
          {!isLastPhase && (
            <div className="text-center mt-4">
              <button
                onClick={() => setPhase(allParagraphs.length - 1)}
                className="text-sm text-[#3A5A8C]/60 hover:text-[#C25E7A] underline transition-colors"
              >
                Langsung ke akhir surat →
              </button>
            </div>
          )}

          {/* Next stage — appears when letter is done */}
          <AnimatePresence>
            {isLastPhase && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="mt-10"
              >
                <NextStageButton to="/games" label="Lanjut ke Games 🎮" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageWrapper>
  )
}
