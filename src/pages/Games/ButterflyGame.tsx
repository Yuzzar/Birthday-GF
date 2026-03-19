import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../../components/ui/PageWrapper'
import { useStore } from '../../store/useStore'

interface Target {
  id: number
  createdAt: number
  x: number
  y: number
  emoji: string
  size: number
}

let idCounter = 0

function randomTarget(): Target {
  const emojis = ['💕', '🦋', '🌸', '💖', '⭐', '💗', '🎀', '💙']
  return {
    id: idCounter++,
    createdAt: Date.now(),
    x: 5 + Math.random() * 80,
    y: 15 + Math.random() * 70,
    emoji: emojis[Math.floor(Math.random() * emojis.length)],
    size: 36 + Math.random() * 24,
  }
}

export default function ButterflyGame() {
  const [targets, setTargets] = useState<Target[]>([])
  const [score, setScore] = useState(0)
  const [missed, setMissed] = useState(0)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const { updateScore, markGameCompleted } = useStore()

  // Spawn targets
  useEffect(() => {
    if (!running) return
    const spawnRate = Math.max(600, 1400 - score * 15)
    const id = setInterval(() => {
      setTargets((prev) => [...prev.slice(-12), randomTarget()])
    }, spawnRate)
    return () => clearInterval(id)
  }, [running, score])

  // Auto-remove targets after 1.5s (miss)
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const now = Date.now()
      setTargets((prev) => {
        const toRemove = prev.filter((t) => now - t.createdAt > 1500)
        if (toRemove.length > 0) setMissed((m) => m + toRemove.length)
        return prev.filter((t) => now - t.createdAt <= 1500)
      })
    }, 200)
    return () => clearInterval(id)
  }, [running])

  // Countdown
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setRunning(false)
          setDone(true)
          updateScore('butterfly', score)
          markGameCompleted('butterfly')
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [running, score])

  const handleClick = useCallback((id: number) => {
    setTargets((prev) => prev.filter((t) => t.id !== id))
    setScore((s) => s + 5)
  }, [])

  function start() {
    idCounter = 0
    setTargets([])
    setScore(0)
    setMissed(0)
    setTimeLeft(30)
    setDone(false)
    setRunning(true)
  }

  const comment =
    score >= 100 ? 'GILA REFLEX-NYA! Masterclass! 🦋👑' :
    score >= 60 ? 'Lumayan juga sih, hehe 😊' :
    score >= 30 ? 'Bisa lah, latihan lagi ya 😅' :
    'Wkwkwk lambat amat, kupu-kupunya kabur semua 😂'

  return (
    <PageWrapper>
      <div className="bg-dream" style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '5rem 1.5rem 2.5rem', position: 'relative', overflowX: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', width: '100%', maxWidth: '32rem' }}>
          <Link to="/games" className="text-[#C25E7A] text-sm hover:underline">← Kembali</Link>
          <div className="flex gap-4 items-center">
            <span className="glass px-3 py-1 rounded-full text-sm text-[#C25E7A] font-bold">💕 {score}</span>
            <span className="glass px-3 py-1 rounded-full text-sm text-[#3A5A8C] font-bold">⏱ {timeLeft}s</span>
            <span className="glass px-3 py-1 rounded-full text-sm text-red-400 font-bold">Miss: {missed}</span>
          </div>
        </div>

        {/* Game area */}
        <div className="glass rounded-3xl overflow-hidden" style={{ position: 'relative', width: '100%', maxWidth: '32rem', height: '65vh' }}>
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, #CAE9FF 0%, #FFCCD5 100%)' }}
          >
            {running && targets.map((t) => (
              <motion.button
                key={t.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                style={{ position: 'absolute', left: `${t.x}%`, top: `${t.y}%`, fontSize: t.size }}
                onClick={() => handleClick(t.id)}
                className="cursor-pointer hover:scale-125 transition-transform"
              >
                {t.emoji}
              </motion.button>
            ))}

            {/* Game not started */}
            {!running && !done && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4" style={{ padding: '1.5rem' }}>
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-8xl"
                >
                  🦋
                </motion.div>
                <h2 className="font-dancing text-4xl text-[#C25E7A]">Tangkap Hatiku!</h2>
                <p className="text-[#3A5A8C]/80 text-center text-sm leading-relaxed" style={{ maxWidth: '20rem' }}>
                  Cinta itu seperti kupu-kupu — indah, lembut, dan bisa terbang pergi kapan saja.
                  Di hari spesialmu ini, tangkap setiap hati sebelum pergi...
                  <br /><br />
                  <span className="italic text-[#C25E7A]">
                    "Karena cinta yang nyata butuh usaha untuk dijaga, dan aku akan selalu berusaha untukmu."
                  </span>
                </p>
                <button onClick={start} className="btn-primary">
                  🎯 Mulai Menangkap!
                </button>
              </div>
            )}

            {/* Done */}
            {done && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.4 }}
                  className="bg-white rounded-3xl p-8 text-center shadow-2xl mx-4"
                >
                  <div className="text-6xl mb-3">{score >= 60 ? '🏆' : '😂'}</div>
                  <p className="font-dancing text-3xl text-[#C25E7A] mb-1">Waktu Habis!</p>
                  <p className="text-5xl font-bold text-[#C25E7A]">{score} poin</p>
                  <p className="text-[#3A5A8C] text-sm mt-2">{comment}</p>
                  <div className="flex gap-3 justify-center mt-4">
                    <button onClick={start} className="btn-primary text-sm">🔄 Lagi!</button>
                    <Link to="/games" className="btn-primary text-sm">← Hub</Link>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </div>
        <p className="text-center text-xs text-[#3A5A8C]/60 mt-3">Klik semua yang terbang sebelum hilang!</p>
      </div>
    </PageWrapper>
  )
}
