import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  exit:    { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

export default function PageWrapper({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`page-wrapper w-full ${className}`}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  )
}
