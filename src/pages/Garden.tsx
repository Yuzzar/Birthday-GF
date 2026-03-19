import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import PageWrapper from '../components/ui/PageWrapper'
import NextStageButton from '../components/ui/NextStageButton'
import { useStore } from '../store/useStore'
import { FLOWER_MESSAGES, BUTTERFLY_MESSAGES } from '../data/content'

// ─── Types ──────────────────────────────────────────────────────────────────
type Phase = 'hunt' | 'transition' | 'discover' | 'celebrate'
type Burst = { id: number; x: number; y: number; text: string }

// ─── Butterfly data: starting positions (%) + animated flight path (px) ─────
const BFLIES = [
  { x: 15, y: 20, xK: [0, 45, -30, 60, -20, 35, 0] as number[], yK: [0, -35, 20, -50, 15, -25, 0] as number[], dur: 7 },
  { x: 65, y: 15, xK: [0, -50, 38, -44, 28, -20, 0] as number[], yK: [0, -22, 42, -35, 22, -38, 0] as number[], dur: 9 },
  { x: 40, y: 32, xK: [0, 38, -52, 32, -22, 47, 0] as number[], yK: [0, -48, 22, -62, 28, -38, 0] as number[], dur: 8 },
  { x: 78, y: 25, xK: [0, -42, 58, -52, 28, -32, 0] as number[], yK: [0, -22, -42, 28, -32, 16, 0] as number[], dur: 10 },
  { x: 28, y: 45, xK: [0, 52, -28, 42, -48, 28, 0] as number[], yK: [0, -58, 32, -48, 38, -28, 0] as number[], dur: 7.5 },
]

// ─── Flower data: depth layers ───────────────────────────────────────────────
const FLOWERS = [
  // back row (far/small)
  { id: 0, top: 57, left:  8, size: 36, msgIdx: 0 },
  { id: 1, top: 55, left: 33, size: 32, msgIdx: 1 },
  { id: 2, top: 57, left: 60, size: 34, msgIdx: 2 },
  { id: 3, top: 56, left: 84, size: 30, msgIdx: 3 },
  // mid row
  { id: 4, top: 68, left: 18, size: 54, msgIdx: 4 },
  { id: 5, top: 66, left: 48, size: 58, msgIdx: 5 },
  { id: 6, top: 69, left: 74, size: 52, msgIdx: 0 },
  // front row (close/large)
  { id: 7, top: 80, left:  6, size: 74, msgIdx: 1 },
  { id: 8, top: 78, left: 38, size: 78, msgIdx: 2 },
  { id: 9, top: 81, left: 68, size: 72, msgIdx: 3 },
]

// ─── Grass cluster decorative positions (camouflage for hidden flowers) ──────
const GRASS = [
  { l:  4, t: 57 }, { l: 17, t: 60 }, { l: 30, t: 55 }, { l: 44, t: 58 },
  { l: 57, t: 56 }, { l: 70, t: 59 }, { l: 83, t: 57 }, { l: 91, t: 60 },
  { l: 11, t: 68 }, { l: 25, t: 65 }, { l: 40, t: 70 }, { l: 55, t: 67 },
  { l: 68, t: 69 }, { l: 80, t: 66 },
  { l:  2, t: 79 }, { l: 14, t: 82 }, { l: 27, t: 77 }, { l: 42, t: 80 },
  { l: 58, t: 78 }, { l: 73, t: 81 }, { l: 86, t: 79 }, { l: 95, t: 82 },
]
const GRASS_EMOJIS = ['🌿', '🍃', '🌾', '🌿', '🍂', '🌾', '🍃', '🌿']


// ─── Net Cursor SVG ──────────────────────────────────────────────────────────
function NetCursor({ x, y, swing }: { x: number; y: number; swing: boolean }) {
  return (
    <div
      className="pointer-events-none fixed z-50"
      style={{ left: x - 22, top: y - 22, width: 76, height: 92 }}
    >
      <motion.svg
        key={swing ? 1 : 0}
        width="76"
        height="92"
        viewBox="0 0 76 92"
        fill="none"
        style={{ transformOrigin: '50% 82%' }}
        animate={swing ? { rotate: [0, -28, 50, -18, 6, 0] } : { rotate: 0 }}
        transition={{ duration: 0.48, ease: 'easeInOut' }}
      >
        <defs>
          <clipPath id="nc">
            <circle cx="38" cy="30" r="26" />
          </clipPath>
        </defs>
        {/* Hoop */}
        <circle cx="38" cy="30" r="26" stroke="#7B5C14" strokeWidth="3.5" fill="rgba(255,255,200,0.06)" />
        {/* Net grid */}
        <g clipPath="url(#nc)" stroke="rgba(210,180,100,0.5)" strokeWidth="0.9">
          {[14, 22, 30, 38, 46, 54, 62].map(v => (
            <line key={`v${v}`} x1={v} y1="4" x2={v} y2="56" />
          ))}
          {[10, 17, 24, 30, 37, 44, 51].map(h => (
            <line key={`h${h}`} x1="12" y1={h} x2="64" y2={h} />
          ))}
        </g>
        {/* Handle */}
        <line x1="38" y1="56" x2="55" y2="88" stroke="#5E3D10" strokeWidth="5" strokeLinecap="round" />
      </motion.svg>
    </div>
  )
}

// ─── FlowerCard (discover phase) ─────────────────────────────────────────────
function FlowerCard({ f, onFound }: { f: typeof FLOWERS[0]; onFound: (id: number) => void }) {
  const [found, setFound] = useState(false)
  const [showMsg, setShowMsg] = useState(false)
  const msg = FLOWER_MESSAGES[f.msgIdx % FLOWER_MESSAGES.length]

  function handleClick() {
    if (found) { setShowMsg(v => !v); return }
    setFound(true)
    setShowMsg(true)
    onFound(f.id)
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { x: f.left / 100, y: f.top / 100 },
      colors: [msg.color, '#FFB7C5', '#BDE0FF', '#FFD700'],
    })
  }

  return (
    <div
      className="absolute"
      style={{ top: `${f.top}%`, left: `${f.left}%`, zIndex: found ? 8 : 2 }}
    >
      <motion.button
        onClick={handleClick}
        className="relative flex flex-col items-center cursor-pointer"
        style={{ fontSize: f.size }}
        title={found ? msg.title : '🔍 Cari bunga!'}
        initial={{ opacity: 0.1, scale: 0.72 }}
        animate={
          found
            ? { opacity: 1, scale: [0.72, 1.6, 1.0], rotate: [0, 14, -10, 0], y: 0 }
            : { y: [0, -5, 0] }
        }
        whileHover={found ? { scale: 1.1 } : { opacity: 0.42, scale: 0.82 }}
        transition={
          found
            ? { duration: 0.58, ease: 'easeOut' }
            : { duration: 2.6 + f.id * 0.25, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <span>{found ? '🌹' : '🌸'}</span>
        <div
          style={{
            width: 4,
            height: f.size * 0.5,
            marginTop: -2,
            borderRadius: 2,
            background: 'linear-gradient(to bottom, #5cb85c, #3d8b3d)',
          }}
        />
      </motion.button>

      {/* Message card */}
      <AnimatePresence>
        {showMsg && found && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-56 rounded-2xl p-4 shadow-2xl z-30"
            style={{
              background: 'rgba(255,255,255,0.93)',
              backdropFilter: 'blur(14px)',
              border: `2px solid ${msg.color}`,
            }}
          >
            <p className="font-dancing text-lg font-bold text-[#C25E7A] mb-1">{msg.title}</p>
            <p className="text-xs text-[#3A5A8C] leading-relaxed">{msg.message}</p>
            <button
              onClick={() => setShowMsg(false)}
              className="mt-2 text-xs text-[#C25E7A]/60 hover:text-[#C25E7A]"
            >
              ✕ Tutup
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ─── Garden main component ───────────────────────────────────────────────────
export default function Garden() {
  const [phase, setPhase] = useState<Phase>('hunt')
  const [caught, setCaught] = useState<Set<number>>(new Set())
  const [found, setFound] = useState<Set<number>>(new Set())
  const [mouse, setMouse] = useState({ x: -200, y: -200 })
  const [swing, setSwing] = useState(false)
  const [bursts, setBursts] = useState<Burst[]>([])
  const burstIdRef = useRef(0)
  const bflyEls = useRef<(HTMLButtonElement | null)[]>([])
  const { setGardenCompleted } = useStore()

  function triggerSwing() {
    setSwing(true)
    setTimeout(() => setSwing(false), 560)
  }

  function catchButterfly(idx: number) {
    if (caught.has(idx)) return
    // Capture screen position for burst message
    const el = bflyEls.current[idx]
    let bx = BFLIES[idx].x
    let by = BFLIES[idx].y
    if (el) {
      const r = el.getBoundingClientRect()
      bx = ((r.left + r.width / 2) / window.innerWidth) * 100
      by = ((r.top + r.height / 2) / window.innerHeight) * 100
    }
    triggerSwing()
    // Floating message burst from butterfly position
    const id = ++burstIdRef.current
    const txt = BUTTERFLY_MESSAGES[idx % BUTTERFLY_MESSAGES.length]
    setBursts(prev => [...prev, { id, x: bx, y: by, text: txt }])
    setTimeout(() => setBursts(prev => prev.filter(b => b.id !== id)), 3200)
    // Mark caught; after 5 go to transition
    setCaught(prev => {
      const next = new Set([...prev, idx])
      if (next.size >= 5) setTimeout(() => setPhase('transition'), 500)
      return next
    })
  }

  function handleFlowerFound(id: number) {
    setFound(prev => {
      const next = new Set([...prev, id])
      if (next.size >= 10) {
        setGardenCompleted()
        setTimeout(() => {
          confetti({ particleCount: 160, spread: 70, origin: { y: 0.4 }, colors: ['#FF8FAB', '#C25E7A', '#BDE0FF', '#FFD700', '#FFB7C5'] })
          setTimeout(() => confetti({ particleCount: 100, spread: 120, origin: { y: 0.6 }, colors: ['#FFB7C5', '#AED6F1', '#FFD700'] }), 320)
          setPhase('celebrate')
        }, 500)
      }
      return next
    })
  }

  return (
    <PageWrapper>
      <div
        className="relative w-full overflow-hidden select-none"
        style={{ height: '100dvh', cursor: phase === 'hunt' ? 'none' : 'default' }}
        onMouseMove={e => { if (phase === 'hunt') setMouse({ x: e.clientX, y: e.clientY }) }}
        onTouchMove={e => {
          if (phase !== 'hunt') return
          const t = e.touches[0]
          setMouse({ x: t.clientX, y: t.clientY })
        }}
        onClick={() => { if (phase === 'hunt') triggerSwing() }}
      >
        {/* Net cursor (hunt phase only) */}
        {phase === 'hunt' && <NetCursor x={mouse.x} y={mouse.y} swing={swing} />}

        {/* Sky */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg,#87CEEB 0%,#B8E4F7 32%,#D4F0C4 58%,#7DC455 65%)' }}
        />

        {/* Clouds */}
        {[{ l: 4, t: 6, s: 70, d: 18 }, { l: 52, t: 4, s: 90, d: 24 }, { l: 78, t: 9, s: 55, d: 21 }, { l: 28, t: 15, s: 50, d: 30 }].map((c, i) => (
          <motion.div
            key={i}
            animate={{ x: [0, 40, 0] }}
            transition={{ duration: c.d, repeat: Infinity, ease: 'linear' }}
            className="absolute pointer-events-none opacity-75"
            style={{ left: `${c.l}%`, top: `${c.t}%`, fontSize: c.s }}
          >
            ☁️
          </motion.div>
        ))}

        {/* Sun */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute text-6xl md:text-7xl pointer-events-none"
          style={{ right: '7%', top: '5%' }}
        >
          ☀️
        </motion.div>

        {/* Ground */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: '40%',
            background: 'linear-gradient(180deg,#7DC455 0%,#5DA832 22%,#4A8E25 52%,#3A7018 78%,#2D5A10 100%)',
          }}
        />

        {/* === HUNT PHASE: flying butterflies === */}
        {(phase === 'hunt' || phase === 'transition') &&
          BFLIES.map((b, i) => {
            const isCaught = caught.has(i)
            return (
              <motion.div
                key={i}
                className="absolute"
                style={{ left: `${b.x}%`, top: `${b.y}%` }}
                animate={
                  isCaught
                    ? { scale: 0, opacity: 0, rotate: 360 }
                    : { x: b.xK, y: b.yK }
                }
                transition={
                  isCaught
                    ? { duration: 0.4, ease: 'easeIn' }
                    : { duration: b.dur, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <motion.button
                  ref={el => { bflyEls.current[i] = el }}
                  onClick={e => { e.stopPropagation(); catchButterfly(i) }}
                  className="text-4xl md:text-5xl leading-none"
                  style={{ cursor: 'none', pointerEvents: isCaught ? 'none' : 'auto' }}
                  animate={{ scaleX: [1, -1, 1] }}
                  transition={{ duration: 0.68, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.25 }}
                >
                  🦋
                </motion.button>
              </motion.div>
            )
          })
        }

        {/* === DISCOVER PHASE: grass camouflage clusters === */}
        {(phase === 'discover' || phase === 'celebrate') &&
          GRASS.map((g, i) => (
            <div
              key={i}
              className="absolute pointer-events-none"
              style={{
                left: `${g.l}%`,
                top: `${g.t}%`,
                fontSize: 22 + (i % 3) * 8,
                zIndex: 5,
                opacity: 0.88,
                transform: `rotate(${-15 + (i % 5) * 8}deg)`,
              }}
            >
              {GRASS_EMOJIS[i % GRASS_EMOJIS.length]}
            </div>
          ))
        }

        {/* === DISCOVER PHASE: flowers hidden in semak === */}
        {(phase === 'discover' || phase === 'celebrate') &&
          FLOWERS.map(f => (
            <FlowerCard key={f.id} f={f} onFound={handleFlowerFound} />
          ))
        }

        {/* Floating burst messages from caught butterflies */}
        <AnimatePresence>
          {bursts.map(b => (
            <motion.div
              key={b.id}
              className="fixed pointer-events-none z-50 rounded-xl px-3 py-2 text-xs text-[#3A5A8C] font-medium max-w-45 text-center"
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                transform: 'translate(-50%, -50%)',
                background: 'rgba(189,224,255,0.93)',
                backdropFilter: 'blur(10px)',
                border: '1.5px solid rgba(174,214,241,0.6)',
              }}
              initial={{ opacity: 0, y: 0, scale: 0.5 }}
              animate={{ opacity: 1, y: -70, scale: 1 }}
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.45 }}
            >
              💌 {b.text}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Hunt phase hint */}
        {phase === 'hunt' && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-6 left-0 right-0 flex justify-center z-20 pointer-events-none"
          >
            <div
              className="px-6 py-2.5 rounded-full text-sm text-[#3A5A8C] font-medium"
              style={{ background: 'rgba(255,255,255,0.78)', backdropFilter: 'blur(10px)' }}
            >
              Arahkan jaringnya, terus tangkap kupu-kupunya! 🦋
            </div>
          </motion.div>
        )}

        {/* Discover phase hint */}
        {phase === 'discover' && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute top-6 left-0 right-0 flex justify-center z-20 pointer-events-none"
          >
            <div
              className="px-6 py-2.5 rounded-full text-sm text-[#2D5A10] font-medium"
              style={{ background: 'rgba(255,255,255,0.82)', backdropFilter: 'blur(10px)' }}
            >
              🌸 Cari bunga tersembunyi di dalam semak!
            </div>
          </motion.div>
        )}

        {/* Counter badge */}
        {phase === 'hunt' && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute top-6 right-6 z-20"
          >
            <div
              className="px-4 py-2 rounded-full text-white text-sm font-bold"
              style={{ background: 'rgba(194,94,122,0.85)', backdropFilter: 'blur(8px)' }}
            >
              🦋 {caught.size}/5
            </div>
          </motion.div>
        )}
        {(phase === 'discover' || phase === 'celebrate') && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute top-6 right-6 z-20"
          >
            <div
              className="px-4 py-2 rounded-full text-white text-sm font-bold"
              style={{ background: 'rgba(60,160,70,0.85)', backdropFilter: 'blur(8px)' }}
            >
              🌸 {found.size}/10
            </div>
          </motion.div>
        )}

        {/* Phase transition modal: hunt → discover */}
        <AnimatePresence>
          {phase === 'transition' && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-40"
              style={{ background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(7px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.5, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: 'spring', bounce: 0.42 }}
                className="bg-white/95 rounded-3xl px-10 py-8 text-center shadow-2xl max-w-sm mx-6"
              >
                <p className="text-5xl mb-4">🦋✨🌸</p>
                <p className="font-dancing text-2xl text-[#C25E7A] font-bold mb-2">
                  Yeay, dapet semua!
                </p>
                <p className="text-sm text-[#3A5A8C] leading-relaxed mb-6">
                  Sekarang coba cari bunga-bunga yang ngumpet di taman yuk 🌸
                </p>
                <motion.button
                  onClick={() => setPhase('discover')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 rounded-full text-white font-semibold text-sm shadow-lg"
                  style={{ background: 'linear-gradient(135deg,#C25E7A,#a04a64)' }}
                >
                  Mulai mencari bunga 🌸
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Celebration card */}
        <AnimatePresence>
          {phase === 'celebrate' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', bounce: 0.45 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
            >
              <div
                className="px-8 py-6 rounded-3xl text-center shadow-2xl"
                style={{ background: 'rgba(255,255,255,0.93)', backdropFilter: 'blur(20px)' }}
              >
                <p className="text-5xl mb-3">🌸🦋✨</p>
                <p className="font-dancing text-3xl font-bold text-[#C25E7A] mb-1">
                  Kamu menemukan semua rahasia!
                </p>
                <p className="text-sm text-[#3A5A8C]">Semua bunga taman telah mekar 💕</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next stage button */}
        <AnimatePresence>
          {phase === 'celebrate' && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-16 left-0 right-0 flex justify-center z-40 pointer-events-auto"
            >
              <NextStageButton to="/gallery" delay={0} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  )
}



