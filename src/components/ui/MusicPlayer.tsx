import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'

export default function MusicPlayer() {
  const { musicOn, toggleMusic } = useStore()
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (!audioRef.current) return
    if (musicOn) {
      audioRef.current.play().catch(() => {})
    } else {
      audioRef.current.pause()
    }
  }, [musicOn])

  return (
    <>
      {/* Hidden audio element — taruh file .mp3 di /assets/music/bgm.mp3 */}
      <audio ref={audioRef} loop src="/assets/music/Laufey Valentine Official Audio.mp3" />

      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full glass shadow-lg flex items-center justify-center text-2xl"
        title={musicOn ? 'Matikan musik' : 'Nyalakan musik'}
      >
        <motion.span
          animate={musicOn ? { rotate: [0, 360] } : { rotate: 0 }}
          transition={musicOn ? { duration: 3, repeat: Infinity, ease: 'linear' } : {}}
        >
          {musicOn ? '🎵' : '🔇'}
        </motion.span>
      </motion.button>
    </>
  )
}
