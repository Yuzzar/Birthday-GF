import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-dream flex flex-col items-center justify-center z-50">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="text-6xl mb-6"
      >
        🌸
      </motion.div>
      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="font-dancing text-2xl text-[#C25E7A]"
      >
        Loading...
      </motion.p>
      <div className="flex gap-2 mt-4">
        {['💕', '🦋', '✨'].map((emoji, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
            className="text-xl"
          >
            {emoji}
          </motion.span>
        ))}
      </div>
    </div>
  )
}
