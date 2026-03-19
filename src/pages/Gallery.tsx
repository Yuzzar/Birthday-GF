import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageWrapper from '../components/ui/PageWrapper'
import NextStageButton from '../components/ui/NextStageButton'
import { GALLERY_PHOTOS } from '../data/content'

function PhotoCard({
  src,
  caption,
  rotate,
  index,
  onClick,
}: {
  src: string
  caption: string
  rotate: number
  index: number
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)
  const [imgOk, setImgOk] = useState(true)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.04, y: -6 }}
      whileTap={{ scale: 0.97 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onClick}
      className="polaroid cursor-pointer relative"
      style={{ transformOrigin: 'center', transform: `rotate(${rotate}deg)` }}
    >
      {/* Photo */}
      <div
        className="w-full aspect-square overflow-hidden rounded-sm"
        style={{ minHeight: 160, background: 'linear-gradient(135deg, #FFB7C5 0%, #BDE0FF 100%)' }}
      >
        {imgOk ? (
          <img
            src={src}
            alt={caption}
            className="w-full h-full object-cover"
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-white">
            <span className="text-5xl">💕</span>
            <span className="font-dancing text-base text-center px-2 leading-tight">{caption}</span>
          </div>
        )}
      </div>
      <p className="text-center mt-2 font-dancing text-lg text-gray-600">{caption}</p>

      {/* Heart on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute -top-3 -right-3 text-2xl"
          >
            💕
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function Lightbox({ src, caption, onClose }: { src: string; caption: string; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.7, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.7, y: 40 }}
        transition={{ type: 'spring', bounce: 0.3 }}
        className="relative max-w-2xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-2xl overflow-hidden shadow-2xl bg-white">
          <img src={src} alt={caption} className="w-full object-contain max-h-[70vh]" />
          <div className="p-4 text-center">
            <p className="font-dancing text-2xl text-[#C25E7A]">{caption}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-[#C25E7A] font-bold text-lg hover:scale-110 transition-transform"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null)
  return (
    <PageWrapper>
      {/* Full-width page — ALL layout via inline styles to guarantee centering */}
      <div
        className="bg-dream"
        style={{
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '2.5rem 1.5rem 6rem',
          position: 'relative',
          overflowX: 'hidden',
        }}
      >
        {/* ── Floating background decorations ── */}
        <div className="pointer-events-none select-none" style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }} aria-hidden>
          {[
            { e: '🌸', top: '6%',  left: '2%',  size: '2.2rem', delay: '0s' },
            { e: '💕', top: '12%', right: '3%', size: '1.8rem', delay: '0.6s' },
            { e: '✨', top: '28%', left: '1.5%',size: '1.6rem', delay: '1.1s' },
            { e: '🌷', top: '44%', right: '2%', size: '2rem',   delay: '1.6s' },
            { e: '🦋', top: '58%', left: '3%',  size: '2rem',   delay: '0.8s' },
            { e: '💖', top: '70%', right: '4%', size: '1.7rem', delay: '1.3s' },
            { e: '🌺', top: '82%', left: '2%',  size: '1.9rem', delay: '0.4s' },
            { e: '⭐', top: '18%', right: '7%', size: '1.4rem', delay: '0.9s' },
            { e: '🌼', top: '52%', right: '8%', size: '1.6rem', delay: '0.2s' },
            { e: '💫', top: '36%', left: '5%',  size: '1.5rem', delay: '1.8s' },
          ].map((d, i) => (
            <span
              key={i}
              className="animate-float"
              style={{ position: 'absolute', top: d.top, left: (d as { left?: string }).left, right: (d as { right?: string }).right, fontSize: d.size, animationDelay: d.delay, opacity: 0.55 }}
            >{d.e}</span>
          ))}
        </div>

        {/* ── Main content (centered column) ── */}
        <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '56rem' }}>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}
          >
            <p className="text-sm font-medium tracking-widest uppercase text-[#C25E7A]" style={{ marginBottom: '0.5rem' }}>📷 Kilas Balik</p>
            <h1 className="font-dancing glow-pink" style={{ fontSize: 'clamp(2.8rem, 6vw, 3.75rem)', fontWeight: 700, color: '#C25E7A', marginBottom: '0.75rem' }}>
              Momen Kita
            </h1>
            <p style={{ color: '#3A5A8C', maxWidth: '28rem', margin: '0 auto' }}>
              Sedikit rangkuman dari banyak banget hal random dan seru yang udah kita lewatin 💕
            </p>
          </motion.div>

          {/* Polaroid grid */}
          <div style={{ overflow: 'hidden', padding: '1rem', margin: '-1rem', marginBottom: '2.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {GALLERY_PHOTOS.map((photo, i) => (
                <PhotoCard
                  key={i}
                  {...photo}
                  index={i}
                  onClick={() => setLightbox({ src: photo.src, caption: photo.caption })}
                />
              ))}
            </div>
          </div>

          {/* Love quote strip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            style={{
              marginBottom: '2.5rem',
              borderRadius: '1.5rem',
              padding: '2rem',
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(255,183,197,0.28) 0%, rgba(189,224,255,0.28) 100%)',
              border: '1.5px solid rgba(194,94,122,0.2)',
            }}
          >
            <p className="font-dancing" style={{ fontSize: 'clamp(1.4rem, 3vw, 1.875rem)', color: '#C25E7A', fontStyle: 'italic', lineHeight: 1.6 }}>
              &ldquo;Setiap foto adalah bukti bahwa ada momen
              yang terlalu indah untuk dilupakan&rdquo;
            </p>
            <p style={{ marginTop: '0.75rem', color: '#3A5A8C', fontSize: '0.875rem', opacity: 0.75 }}>— untuk kamu, selalu 💕</p>
          </motion.div>

          {/* Video section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass"
            style={{ borderRadius: '1.5rem', padding: '2rem', textAlign: 'center', marginBottom: '3rem' }}
          >
            <h2 className="font-dancing" style={{ fontSize: '1.875rem', fontWeight: 700, color: '#C25E7A', marginBottom: '0.5rem' }}>🎬 Video Spesial</h2>
            <p style={{ color: '#3A5A8C', fontSize: '0.875rem', marginBottom: '1.5rem' }}>Momen yang terekam indah 💕</p>

            <div style={{ aspectRatio: '16/9', background: 'linear-gradient(135deg, rgba(255,183,197,0.3), rgba(189,224,255,0.3))', borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '2px solid rgba(255,183,197,0.5)' }}>
              <video
                controls
                style={{ width: '100%', height: '100%', borderRadius: '1rem' }}
                poster=""
                onError={(e) => {
                  const t = e.currentTarget
                  t.style.display = 'none'
                  t.parentElement!.innerHTML = `
                    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.75rem;padding:3rem 1rem">
                      <span style="font-size:4rem">🎬</span>
                      <p style="color:#C25E7A;font-family:'Dancing Script',cursive;font-size:1.5rem;font-weight:700">Video Kita</p>
                      <p style="color:#3A5A8C;font-size:0.875rem;text-align:center;opacity:0.7">Momen indah yang tersimpan di hati 💕</p>
                    </div>
                  `
                }}
              >
                <source src="/assets/videos/video birthday.mp4" type="video/mp4" />
              </video>
            </div>
          </motion.div>

          {/* Next stage button */}
          <div style={{ paddingBottom: '5rem' }}>
            <NextStageButton to="/letter" delay={0.4} />
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <Lightbox src={lightbox.src} caption={lightbox.caption} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
    </PageWrapper>
  )
}
