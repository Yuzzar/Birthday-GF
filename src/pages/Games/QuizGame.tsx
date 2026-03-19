import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '../../components/ui/PageWrapper'
import { QUIZ_QUESTIONS } from '../../data/content'
import { useStore } from '../../store/useStore'

const WRONG_FACES = ['😂', '🤦', '💀', '🫠', '😵']

export default function QuizGame() {
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [showWrong, setShowWrong] = useState(false)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const { updateScore, markGameCompleted } = useStore()

  const q = QUIZ_QUESTIONS[current]

  function handleAnswer(idx: number) {
    if (selected !== null) return
    setSelected(idx)

    if (idx === q.correct) {
      setScore((s) => s + 10)
      setTimeout(() => next(), 1200)
    } else {
      setShowWrong(true)
    }
  }

  function dismissWrong() {
    setShowWrong(false)
    setTimeout(() => next(), 400)
  }

  function next() {
    if (current + 1 >= QUIZ_QUESTIONS.length) {
      setDone(true)
      updateScore('quiz', score + (selected === q.correct ? 10 : 0))
      markGameCompleted('quiz')
    } else {
      setCurrent((c) => c + 1)
      setSelected(null)
    }
  }

  function restart() {
    setCurrent(0)
    setScore(0)
    setSelected(null)
    setDone(false)
    setShowWrong(false)
  }

  if (done) {
    const percent = Math.round((score / (QUIZ_QUESTIONS.length * 10)) * 100)
    const rating =
      percent === 100 ? 'SEMPURNA! Kamu kenal banget sama Wulan! 💕' :
      percent >= 60 ? 'Lumayan sih... tapi masih ada yang kurang!' :
      'PARAH BANGET SIH! Beneran kenal Wulan ga tuh? 😂'

    return (
      <PageWrapper>
        <div className="bg-dream" style={{ width: '100%', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 1.5rem 4rem', overflowX: 'hidden' }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className="glass rounded-3xl p-10 text-center"
            style={{ width: '100%', maxWidth: '28rem' }}
          >
            <div className="text-7xl mb-4">{percent >= 60 ? '🏆' : '😅'}</div>
            <h2 className="font-dancing text-4xl text-[#C25E7A] mb-2">Selesai!</h2>
            <p className="text-5xl font-bold text-[#C25E7A] mb-2">{score} / {QUIZ_QUESTIONS.length * 10}</p>
            <p className="text-lg text-[#3A5A8C] mb-6">{rating}</p>
            <div className="flex gap-3 justify-center flex-wrap">
              <button onClick={restart} className="btn-primary">🔄 Coba Lagi</button>
              <Link to="/games" className="btn-primary">← Games Hub</Link>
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
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-7xl mb-4"
            >
              🧠
            </motion.div>
            <h2 className="font-dancing text-4xl text-[#C25E7A] mb-3">Quiz Wulan</h2>
            <p className="text-[#3A5A8C]/80 text-sm leading-relaxed mb-6">
              Katanya sih aku kenal kamu banget. Coba kita tes, kira-kira pertanyaan seputar kamu ini bisa aku jawab dengan bener atau malah dapet omelan? 😂
            </p>
            <button onClick={() => setStarted(true)} className="btn-primary">
              🧠 Mulai Quiz!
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
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <Link to="/games" className="text-[#C25E7A] hover:underline text-sm">← Kembali</Link>
            <span className="glass px-4 py-1.5 rounded-full text-sm font-semibold text-[#C25E7A]">
              Skor: {score}
            </span>
          </div>

          {/* Progress */}
          <div className="w-full h-2 bg-[#FFB7C5]/30 rounded-full mb-6">
            <motion.div
              animate={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
              className="h-2 bg-linear-to-r from-[#FF8FAB] to-[#BDE0FF] rounded-full"
            />
          </div>

          {/* Question */}
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            className="glass rounded-3xl p-8 mb-6 text-center"
          >
            <p className="text-xs text-[#C25E7A] mb-3">Pertanyaan {current + 1} / {QUIZ_QUESTIONS.length}</p>
            <h2 className="font-dancing text-2xl md:text-3xl text-[#3A5A8C] font-semibold">{q.question}</h2>
          </motion.div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-3">
            {q.options.map((opt, i) => {
              const isCorrect = i === q.correct
              const isSelected = i === selected
              let bg = 'glass hover:shadow-md hover:scale-[1.02]'
              if (selected !== null) {
                if (isCorrect) bg = 'bg-green-100 border-2 border-green-400'
                else if (isSelected) bg = 'bg-red-100 border-2 border-red-400'
                else bg = 'opacity-50 glass'
              }

              return (
                <motion.button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  whileTap={selected === null ? { scale: 0.97 } : {}}
                  className={`w-full px-5 py-4 rounded-2xl text-left text-[#3A5A8C] font-medium transition-all duration-200 ${bg}`}
                >
                  <span className="mr-3">{['A', 'B', 'C', 'D'][i]}.</span>
                  {opt}
                  {selected !== null && isCorrect && <span className="float-right">✅</span>}
                  {isSelected && !isCorrect && <span className="float-right">❌</span>}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Wrong answer overlay */}
      <AnimatePresence>
        {showWrong && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-6"
            onClick={dismissWrong}
          >
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: [0, -5, 5, 0] }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="bg-red-50 border-4 border-red-300 rounded-3xl p-8 max-w-sm w-full text-center"
            >
              <div className="text-7xl mb-4">
                {WRONG_FACES[current % WRONG_FACES.length]}
              </div>
              <p className="text-red-500 font-bold text-xl mb-2">SALAH!</p>
              <p className="text-red-400 font-medium">{q.wrongMsg}</p>
              <button onClick={dismissWrong} className="mt-4 bg-red-400 text-white px-6 py-2 rounded-full font-semibold">
                Oke oke, lanjut...
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
