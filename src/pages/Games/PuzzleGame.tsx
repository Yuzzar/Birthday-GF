import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '../../components/ui/PageWrapper'
import { useStore } from '../../store/useStore'

// ── PHOTO PUZZLE ──────────────────────────────────────────────
// Foto ada di: public/assets/photos/puzzle-photo.jpg
const PHOTO = '/assets/photos/puzzle-photo.jpg'
const GRID = 3
const TOTAL = GRID * GRID

function makeShuffle(): number[] {
  const arr = Array.from({ length: TOTAL }, (_, i) => i)
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  // Pastikan tidak langsung selesai
  if (arr.every((v, i) => v === i)) {
    ;[arr[0], arr[1]] = [arr[1], arr[0]]
  }
  return arr
}

function isSolved(grid: number[]) {
  return grid.every((v, i) => v === i)
}

// Background CSS untuk menampilkan potongan foto
function pieceBg(pieceIdx: number): React.CSSProperties {
  const row = Math.floor(pieceIdx / GRID)
  const col = pieceIdx % GRID
  return {
    backgroundImage: `url(${PHOTO})`,
    backgroundSize: `${GRID * 100}% ${GRID * 100}%`,
    backgroundPosition: `${(col / (GRID - 1)) * 100}% ${(row / (GRID - 1)) * 100}%`,
    backgroundRepeat: 'no-repeat',
    // Fallback color kalau foto belum ada
    backgroundColor: `hsl(${pieceIdx * 40 + 10}, 60%, 85%)`,
  }
}

export default function PuzzleGame() {
  const [grid, setGrid] = useState<number[]>(makeShuffle)
  const [moves, setMoves] = useState(0)
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)
  const [selected, setSelected] = useState<number | null>(null)   // tap-to-swap
  const [draggingFrom, setDraggingFrom] = useState<number | null>(null) // drag
  const [showHint, setShowHint] = useState(false)
  const { updateScore, markGameCompleted } = useStore()

  function doSwap(a: number, b: number) {
    if (a === b) return
    const newGrid = [...grid]
    ;[newGrid[a], newGrid[b]] = [newGrid[b], newGrid[a]]
    const newMoves = moves + 1
    setGrid(newGrid)
    setMoves(newMoves)
    if (isSolved(newGrid)) {
      setTimeout(() => {
        setDone(true)
        updateScore('puzzle', Math.max(0, 300 - newMoves * 3))
        markGameCompleted('puzzle')
      }, 300)
    }
  }

  // Tap-to-swap (mobile friendly)
  function handleTap(pos: number) {
    if (draggingFrom !== null) return
    if (selected === null) {
      setSelected(pos)
    } else if (selected === pos) {
      setSelected(null)
    } else {
      doSwap(selected, pos)
      setSelected(null)
    }
  }

  // HTML5 drag-and-drop (desktop)
  function handleDragStart(e: React.DragEvent, pos: number) {
    e.dataTransfer.effectAllowed = 'move'
    setDraggingFrom(pos)
    setSelected(null)
  }

  function handleDrop(e: React.DragEvent, pos: number) {
    e.preventDefault()
    if (draggingFrom === null) return
    doSwap(draggingFrom, pos)
    setDraggingFrom(null)
  }

  function restart() {
    setGrid(makeShuffle())
    setMoves(0)
    setDone(false)
    setSelected(null)
    setDraggingFrom(null)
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
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-7xl mb-4"
            >
              🧩
            </motion.div>
            <h2 className="font-dancing text-4xl text-[#C25E7A] mb-3">Susun Fotomu</h2>
            <p className="text-[#3A5A8C]/80 text-sm leading-relaxed mb-4">
              Hubungan itu seperti puzzle — butuh kesabaran untuk menyusun setiap potongan.
              Tapi ketika semua sudah tepat, gambar yang muncul adalah sesuatu yang sangat indah.
            </p>
            <p className="italic text-[#C25E7A] text-sm mb-6">
              "Susunlah setiap potongan, seperti kamu menyusun hari-hari bersama dia — perlahan, penuh cinta."
            </p>
            <button onClick={() => setStarted(true)} className="btn-primary">
              🧩 Mulai Menyusun!
            </button>
          </motion.div>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="bg-dream" style={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '5rem 1.5rem 4rem', overflowX: 'hidden' }}>
        <div style={{ width: '100%', maxWidth: '26rem' }}>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <Link to="/games" className="text-[#C25E7A] text-sm hover:underline">← Kembali</Link>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span className="glass px-3 py-1 rounded-full text-sm font-semibold text-[#C25E7A]">
                {moves} langkah
              </span>
              <button
                onClick={() => setShowHint(h => !h)}
                className="glass px-3 py-1 rounded-full text-xs text-[#3A5A8C] hover:shadow-md"
              >
                {showHint ? '🙈 Tutup' : '👁 Lihat Foto'}
              </button>
            </div>
          </div>

          <h1 className="font-dancing text-3xl text-[#C25E7A] text-center mb-1">🧩 Susun Fotomu</h1>
          <p className="text-xs text-center mb-3" style={{ color: selected !== null ? '#C25E7A' : 'rgba(58,90,140,0.6)' }}>
            {selected !== null
              ? '✨ Pilih kotak lain untuk ditukar!'
              : 'Seret potongan · atau Tap untuk pilih & tukar'}
          </p>

          {/* Hint preview */}
          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: 'hidden', marginBottom: '0.75rem' }}
              >
                <div className="glass rounded-2xl p-2 text-center">
                  <p className="text-xs text-[#C25E7A] mb-1">Foto yang harus disusun:</p>
                  <img
                    src={PHOTO}
                    alt="Preview foto puzzle"
                    style={{ width: '100%', borderRadius: '10px', maxHeight: '140px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Puzzle grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${GRID}, 1fr)`,
              gap: '5px',
              width: '100%',
              aspectRatio: '1',
              backgroundColor: 'rgba(194,94,122,0.25)',
              borderRadius: '18px',
              padding: '5px',
              position: 'relative',
            }}
          >
            {grid.map((pieceIdx, pos) => {
              const isSelected = selected === pos
              const isDragging = draggingFrom === pos
              return (
                <div
                  key={pos}
                  draggable={!done}
                  onDragStart={(e) => handleDragStart(e, pos)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(e, pos)}
                  onDragEnd={() => setDraggingFrom(null)}
                  onClick={() => !done && handleTap(pos)}
                  style={{
                    ...pieceBg(pieceIdx),
                    borderRadius: '10px',
                    cursor: done ? 'default' : isSelected ? 'cell' : 'grab',
                    border: isSelected
                      ? '3px solid #C25E7A'
                      : isDragging
                      ? '3px solid #3A5A8C'
                      : '2px solid rgba(255,255,255,0.5)',
                    opacity: isDragging ? 0.35 : 1,
                    boxShadow: isSelected
                      ? '0 0 18px 4px rgba(194,94,122,0.55)'
                      : '0 2px 6px rgba(0,0,0,0.12)',
                    transition: 'border 0.15s, box-shadow 0.15s, opacity 0.15s',
                    userSelect: 'none',
                  }}
                />
              )
            })}

            {/* Reveal: show full photo when done */}
            <AnimatePresence>
              {done && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    inset: '5px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    boxShadow: '0 0 40px 8px rgba(194,94,122,0.5)',
                  }}
                >
                  <img
                    src={PHOTO}
                    alt="Foto tersusun"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Restart */}
          {!done && (
            <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'center' }}>
              <button onClick={restart} className="text-sm text-[#C25E7A] hover:underline">
                🔄 Acak Ulang
              </button>
            </div>
          )}

          {/* Done card */}
          <AnimatePresence>
            {done && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="glass rounded-3xl p-6 text-center"
                style={{ marginTop: '1rem' }}
              >
                <div className="text-5xl mb-2">🎉</div>
                <p className="font-dancing text-3xl text-[#C25E7A] mb-1">Foto Tersusun!</p>
                <p className="text-[#3A5A8C]">{moves} langkah · Score: {Math.max(0, 300 - moves * 3)}</p>
                <p className="text-xs italic mt-2" style={{ color: 'rgba(194,94,122,0.8)' }}>
                  "Potongan-potongan kecil yang akhirnya menjadi sempurna — persis seperti kalian."
                </p>
                <div className="flex gap-3 justify-center mt-4">
                  <button onClick={restart} className="btn-primary text-sm">🔄 Lagi!</button>
                  <Link to="/games" className="btn-primary text-sm">← Hub</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </PageWrapper>
  )
}
