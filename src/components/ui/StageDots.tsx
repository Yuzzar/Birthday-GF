import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'

const STAGE_MAP: Record<string, number> = {
  '/welcome': 1,
  '/garden': 2,
  '/gallery': 3,
  '/letter': 4,
  '/games': 5,
  '/surprise': 6,
  '/cake': 7,
}

const TOTAL = 7

export default function StageDots() {
  const { pathname } = useLocation()

  // Hidden on intro and game sub-pages (show games stage)
  if (pathname === '/') return null

  let current = STAGE_MAP[pathname]
  if (!current && pathname.startsWith('/games')) current = 5
  if (!current) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="fixed bottom-5 left-0 right-0 flex justify-center items-center gap-2 z-40 pointer-events-none"
    >
      {Array.from({ length: TOTAL }, (_, i) => {
        const n = i + 1
        const isActive = n === current
        const isPast = n < current
        return (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.9 + i * 0.06 }}
            className="rounded-full transition-all duration-500"
            style={{
              width: isActive ? 24 : 8,
              height: 8,
              background: isActive
                ? '#C25E7A'
                : isPast
                ? 'rgba(194,94,122,0.45)'
                : 'rgba(194,94,122,0.18)',
            }}
          />
        )
      })}
    </motion.div>
  )
}
