import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

interface NextStageButtonProps {
  to: string
  label?: string
  className?: string
  delay?: number
}

export default function NextStageButton({
  to,
  label = 'Buka Kejutan Selanjutnya 🎁',
  className = '',
  delay = 0,
}: NextStageButtonProps) {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: 'easeOut' }}
      style={{ display: 'flex', justifyContent: 'center', width: '100%' }}
      className={className}
    >
      <motion.button
        onClick={() => navigate(to)}
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.96 }}
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          width: '100%',
          maxWidth: '24rem',
          padding: '1.25rem 2.5rem',
          borderRadius: '9999px',
          fontWeight: 700,
          color: 'white',
          fontSize: '1.2rem',
          border: 'none',
          cursor: 'pointer',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #FF8FAB 0%, #C25E7A 40%, #AED6F1 100%)',
          boxShadow: '0 8px 40px rgba(194,94,122,0.45), 0 0 0 0 rgba(194,94,122,0.4)',
          animation: 'next-btn-pulse 2.2s ease-in-out infinite',
        }}
      >
        {/* Shimmer overlay */}
        <motion.div
          className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full"
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        />
        <span style={{ position: 'relative', zIndex: 10, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>{label}</span>
      </motion.button>
    </motion.div>
  )
}
