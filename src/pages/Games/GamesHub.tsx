import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../../components/ui/PageWrapper'
import NextStageButton from '../../components/ui/NextStageButton'
import { useStore } from '../../store/useStore'

const GAMES = [
  {
    to: '/games/quiz',
    icon: '🧠',
    title: 'Quiz Wulan',
    desc: 'Seberapa dalam kamu mengenal dia? Buktikan cintamu lewat setiap jawaban!',
    color: 'from-[#FFB7C5] to-[#FF8FAB]',
    badge: 'CINTA',
  },
  {
    to: '/games/butterfly',
    icon: '🦋',
    title: 'Tangkap Hatiku',
    desc: 'Cinta itu indah tapi bisa terbang pergi — tangkap setiap hati sebelum hilang!',
    color: 'from-[#BDE0FF] to-[#AED6F1]',
    badge: 'SERU',
  },
  {
    to: '/games/memory',
    icon: '🃏',
    title: 'Memory Match',
    desc: 'Temukan pasangan kenangan tersembunyi — setiap match adalah momen yang tak terlupakan.',
    color: 'from-[#FFCCD5] to-[#FFB7C5]',
    badge: 'MANIS',
  },
  {
    to: '/games/emoji',
    icon: '🤔',
    title: 'Tebak Emoji',
    desc: 'Hubungan kalian punya bahasa sendiri — tebak arti setiap emoji momen kalian!',
    color: 'from-[#CAE9FF] to-[#BDE0FF]',
    badge: 'LUCU',
  },
  {
    to: '/games/puzzle',
    icon: '🧩',
    title: 'Susun Fotomu',
    desc: 'Hubungan = puzzle. Susun potongannya dengan sabar sampai jadi gambar indah!',
    color: 'from-[#FFD700]/60 to-[#FFB7C5]',
    badge: 'SABAR',
  },
]

export default function GamesHub() {
  const { gameScores, gamesCompleted } = useStore()
  const scoreKeys = ['quiz', 'butterfly', 'memory', 'emoji', 'puzzle'] as const
  const allDone = gamesCompleted.length >= 5

  return (
    <PageWrapper>
      <div className="bg-dream" style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2.5rem 1.5rem 6rem', overflowX: 'hidden' }}>
        <div style={{ width: '100%', maxWidth: '56rem' }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <p className="text-sm tracking-widest uppercase text-[#C25E7A] mb-2">🎮 Zona Main</p>
            <h1 className="font-dancing text-5xl md:text-6xl font-bold text-[#C25E7A] glow-pink mb-3">
              Wulan's Arcade
            </h1>
            <p className="text-[#3A5A8C]" style={{ maxWidth: '28rem', margin: '0 auto' }}>
              Coba mainin ini deh. Berani taruhan kamu pasti senyum-senyum sendiri! 💕
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
            {GAMES.map(({ to, icon, title, desc, color, badge }, i) => {
              const isDone = gamesCompleted.includes(scoreKeys[i])
              return (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  style={isDone ? { boxShadow: '0 0 24px 4px rgba(72,199,116,0.45)' } : {}}
                >
                  <Link to={to} className="block">
                    <div className={`bg-linear-to-br ${color} rounded-3xl p-6 shadow-lg relative overflow-hidden`}>
                      {/* Game badge (top-right) */}
                      <div className="absolute top-4 right-4 bg-white/30 backdrop-blur-sm text-xs font-bold text-white px-2 py-0.5 rounded-full">
                        {badge}
                      </div>

                      {/* Completion / score badge (top-left) */}
                      {isDone ? (
                        <div className="absolute top-4 left-4 bg-green-500/80 text-xs font-bold text-white px-2 py-0.5 rounded-full">
                          ✓ Selesai
                        </div>
                      ) : gameScores[scoreKeys[i]] > 0 ? (
                        <div className="absolute top-4 left-4 bg-white/20 text-xs text-white px-2 py-0.5 rounded-full">
                          Best: {gameScores[scoreKeys[i]]}
                        </div>
                      ) : null}

                      <div className="flex items-start gap-4 mt-4">
                        <span className="text-5xl">{icon}</span>
                        <div>
                          <h3 className="font-dancing text-2xl font-bold text-white mb-1">{title}</h3>
                          <p className="text-white/80 text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex justify-end">
                        <span className="text-white/80 text-sm font-semibold">
                          {isDone ? '✓ Sudah dimainkan' : 'Main sekarang →'}
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>

          {/* Progress + Total score */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 glass rounded-2xl p-6 text-center"
          >
            <p className="font-dancing text-2xl text-[#C25E7A] mb-2">🏆 Total Score Kamu</p>
            <p className="text-4xl font-bold text-[#C25E7A]">
              {Object.values(gameScores).reduce((a, b) => a + b, 0)}
            </p>
            <p className="text-sm text-[#3A5A8C] mt-1">poin dari semua game</p>

            {/* Progress bar */}
            <div className="mt-4">
              <p className="text-sm text-[#3A5A8C] mb-2">
                🎮 {gamesCompleted.length}/5 game selesai
              </p>
              <div className="w-full bg-pink-100 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-linear-to-r from-[#FF8FAB] to-[#C25E7A]"
                  initial={{ width: 0 }}
                  animate={{ width: `${(gamesCompleted.length / 5) * 100}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </div>

            {!allDone && (
              <p className="mt-3 text-xs text-[#C25E7A]/70">
                Selesaikan semua 5 game dulu untuk membuka kejutan! 🎁
              </p>
            )}
          </motion.div>

          <div className="mt-10">
            {allDone ? (
              <NextStageButton to="/surprise" label="Ke Kejutan Terakhir... 🎁" delay={0.3} />
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="flex justify-center"
              >
                <div style={{ display: 'flex', justifyContent: 'center', width: '100%', maxWidth: '24rem', margin: '0 auto', padding: '1.25rem 2.5rem', borderRadius: '9999px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', fontSize: '1rem', cursor: 'not-allowed', userSelect: 'none', background: 'linear-gradient(135deg, #d4a0b0 0%, #a0879a 100%)' }}>
                  🔒 Selesaikan semua game dulu
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  )
}
