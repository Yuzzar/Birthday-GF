import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '../../components/ui/PageWrapper'
import { EMOJI_QUESTIONS } from '../../data/content'
import { useStore } from '../../store/useStore'

export default function EmojiGame() {
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const { updateScore, markGameCompleted } = useStore()

  const q = EMOJI_QUESTIONS[current]

  function handleAnswer(idx: number) {
    if (selected !== null) return
    setSelected(idx)
    if (idx === q.correct) setScore((s) => s + 10)
    setShowExplanation(true)
    setTimeout(() => {
      setShowExplanation(false)
      if (current + 1 >= EMOJI_QUESTIONS.length) {
        setDone(true)
        updateScore('emoji', score + (idx === q.correct ? 10 : 0))
        markGameCompleted('emoji')
      } else {
        setCurrent((c) => c + 1)
        setSelected(null)
      }
    }, 1600)
  }

  function restart() {
    setCurrent(0)
    setScore(0)
    setSelected(null)
    setShowExplanation(false)
    setDone(false)
  }

  if (done) {
    return (
      <PageWrapper>
        <div className="bg-dream" style={{ width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 1.5rem 4rem', overflowX: 'hidden' }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className="glass rounded-3xl p-10 text-center"
            style={{ width: '100%', maxWidth: '24rem' }}
          >
            <div className="text-7xl mb-4">🤔✨</div>
            <h2 className="font-dancing text-4xl text-[#C25E7A] mb-2">Selesai!</h2>
            <p className="text-5xl font-bold text-[#C25E7A]">{score} / {EMOJI_QUESTIONS.length * 10}</p>
            <p className="text-[#3A5A8C] mt-2">
              {score === EMOJI_QUESTIONS.length * 10 ? 'Perfecto! 🎉' : 'Coba lagi biar perfect!'}
            </p>
            <div className="flex gap-3 justify-center mt-6 flex-wrap">
              <button onClick={restart} className="btn-primary text-sm">🔄 Main Lagi</button>
              <Link to="/games" className="btn-primary text-sm">← Hub</Link>
            </div>
          </motion.div>
        </div>
      </PageWrapper>
    )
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
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-7xl mb-4"
            >
              🤔
            </motion.div>
            <h2 className="font-dancing text-4xl text-[#C25E7A] mb-3">Tebak Emoji</h2>
            <p className="text-[#3A5A8C]/80 text-sm leading-relaxed mb-4">
              Setiap emoji menyimpan cerita kalian berdua — dari momen lucu sampai yang bikin baper.
              Hubungan kalian punya bahasa cintanya sendiri, dan emoji-emoji ini adalah buktinya!
            </p>
            <p className="italic text-[#C25E7A] text-sm mb-6">
              "Karena setiap simbol kecil punya makna besar kalau itu tentang kamu."
            </p>
            <button onClick={() => setStarted(true)} className="btn-primary">
              🤔 Mulai Tebak!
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
          <div className="flex justify-between items-center mb-6">
            <Link to="/games" className="text-[#C25E7A] text-sm hover:underline">← Kembali</Link>
            <span className="glass px-4 py-1.5 rounded-full text-sm font-semibold text-[#C25E7A]">
              Skor: {score}
            </span>
          </div>

          {/* Progress */}
          <div className="w-full h-2 bg-[#FFB7C5]/30 rounded-full mb-6">
            <div
              className="h-2 bg-linear-to-r from-[#FF8FAB] to-[#BDE0FF] rounded-full transition-all"
              style={{ width: `${((current + 1) / EMOJI_QUESTIONS.length) * 100}%` }}
            />
          </div>

          <motion.div
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Emoji display */}
            <div className="glass rounded-3xl p-8 text-center mb-6">
              <p className="text-xs text-[#C25E7A] mb-3 uppercase tracking-widest">Tebak Artinya!</p>
              <p className="text-5xl mb-4">{q.emojis}</p>
              <h2 className="font-dancing text-2xl text-[#3A5A8C]">{q.question}</h2>
            </div>

            {/* Options */}
            <div className="grid gap-3">
              {q.options.map((opt, i) => {
                const isCorrect = i === q.correct
                const isSelected = i === selected
                let bg = 'glass hover:shadow-md hover:scale-[1.02] cursor-pointer'
                if (selected !== null) {
                  if (isCorrect) bg = 'bg-green-100 border-2 border-green-400'
                  else if (isSelected) bg = 'bg-red-100 border-2 border-red-400'
                  else bg = 'opacity-50 glass cursor-default'
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className={`w-full px-5 py-3 rounded-2xl text-left text-[#3A5A8C] font-medium transition-all duration-200 ${bg}`}
                  >
                    {opt}
                    {selected !== null && isCorrect && <span className="float-right">✅</span>}
                    {isSelected && !isCorrect && <span className="float-right">❌</span>}
                  </button>
                )
              })}
            </div>

            {/* Explanation toast */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-4 p-4 rounded-2xl text-center ${selected === q.correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}
                >
                  {selected === q.correct ? '✅ Bener!' : '❌ Salah!'} {q.explanation}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  )
}
