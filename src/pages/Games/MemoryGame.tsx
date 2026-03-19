import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '../../components/ui/PageWrapper'
import { useStore } from '../../store/useStore'

const CARD_EMOJIS = ['🌸', '🦋', '💕', '🎀', '⭐', '🌷', '💙', '🍓']

interface Card {
  id: number
  emoji: string
  flipped: boolean
  matched: boolean
}

function makeCards(): Card[] {
  const doubled = [...CARD_EMOJIS, ...CARD_EMOJIS]
  return doubled.sort(() => Math.random() - 0.5).map((emoji, i) => ({
    id: i,
    emoji,
    flipped: false,
    matched: false,
  }))
}

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(makeCards())
  const [flipped, setFlipped] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const { updateScore, markGameCompleted } = useStore()

  const matched = cards.filter((c) => c.matched).length / 2

  useEffect(() => {
    if (matched === CARD_EMOJIS.length) {
      setDone(true)
      markGameCompleted('memory')
      const score = Math.max(0, 200 - moves * 5)
      updateScore('memory', score)
    }
  }, [matched])

  function handleFlip(id: number) {
    if (flipped.length === 2) return
    if (cards[id].flipped || cards[id].matched) return

    const newFlipped = [...flipped, id]
    setCards((prev) => prev.map((c) => c.id === id ? { ...c, flipped: true } : c))
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1)
      const [a, b] = newFlipped
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => {
          setCards((prev) => prev.map((c) => newFlipped.includes(c.id) ? { ...c, matched: true } : c))
          setFlipped([])
        }, 500)
      } else {
        setTimeout(() => {
          setCards((prev) => prev.map((c) => newFlipped.includes(c.id) ? { ...c, flipped: false } : c))
          setFlipped([])
        }, 900)
      }
    }
  }

  function restart() {
    setCards(makeCards())
    setFlipped([])
    setMoves(0)
    setDone(false)
  }

  if (!started) {
    return (
      <PageWrapper>
        <div className="bg-dream" style={{ width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 1.5rem 4rem', overflowX: 'hidden' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-3xl p-10 text-center"
            style={{ width: '100%', maxWidth: '28rem' }}
          >
            <motion.div
              animate={{ rotateY: [0, 180, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="text-7xl mb-4"
            >
              🃏
            </motion.div>
            <h2 className="font-dancing text-4xl text-[#C25E7A] mb-3">Memory Match</h2>
            <p className="text-[#3A5A8C]/80 text-sm leading-relaxed mb-4">
              Di balik setiap kartu tersembunyi kenangan — momen-momen kecil yang membuat hubungan ini istimewa.
              Temukan pasangannya, seperti menemukan potongan cerita cinta yang tersebar...
            </p>
            <p className="italic text-[#C25E7A] text-sm mb-6">
              "Setiap pasangan yang cocok adalah momen yang tak akan pernah hilang dari hati."
            </p>
            <button onClick={() => setStarted(true)} className="btn-primary">
              🃏 Mulai Mencari!
            </button>
          </motion.div>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="bg-dream" style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '6rem 1.5rem 4rem', overflowX: 'hidden' }}>
        <div style={{ width: '100%', maxWidth: '32rem' }}>
          <div className="flex justify-between items-center mb-4">
            <Link to="/games" className="text-[#C25E7A] text-sm hover:underline">← Kembali</Link>
            <div className="flex gap-3">
              <span className="glass px-3 py-1 rounded-full text-sm text-[#C25E7A]">✅ {matched}/{CARD_EMOJIS.length}</span>
              <span className="glass px-3 py-1 rounded-full text-sm text-[#3A5A8C]">Moves: {moves}</span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <AnimatePresence>
              {cards.map((card) => (
                <motion.button
                  key={card.id}
                  onClick={() => handleFlip(card.id)}
                  className={`aspect-square rounded-2xl flex items-center justify-center text-3xl transition-all duration-300 ${
                    card.matched
                      ? 'bg-green-100 border-2 border-green-300 cursor-default'
                      : card.flipped
                      ? 'bg-white shadow-lg border-2 border-[#FFB7C5]'
                      : 'glass cursor-pointer hover:shadow-md hover:scale-105'
                  }`}
                >
                  {card.flipped || card.matched ? card.emoji : '🎀'}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>

          {done && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 glass rounded-3xl p-6 text-center"
            >
              <div className="text-5xl mb-3">🏆</div>
              <p className="font-dancing text-3xl text-[#C25E7A] mb-1">Selesai!</p>
              <p className="text-[#3A5A8C]">{moves} langkah · Score: {Math.max(0, 200 - moves * 5)}</p>
              <div className="flex gap-3 justify-center mt-4">
                <button onClick={restart} className="btn-primary text-sm">🔄 Main Lagi</button>
                <Link to="/games" className="btn-primary text-sm">← Hub</Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </PageWrapper>
  )
}
