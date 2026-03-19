import { Suspense } from 'react'
import { motion } from 'framer-motion'
import PageWrapper from '../components/ui/PageWrapper'
import CountdownTimer from '../components/ui/CountdownTimer'
import ButterflyScene from '../components/3d/ButterflyScene'
import NextStageButton from '../components/ui/NextStageButton'
import { BIRTHDAY } from '../data/content'

export default function Home() {
  return (
    <PageWrapper>
      <div className="relative min-h-screen bg-dream flex flex-col items-center overflow-hidden">
        {/* 3D Background */}
        <Suspense fallback={null}>
          <ButterflyScene height="100vh" />
        </Suspense>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFF9FB]/20 to-[#FFF9FB]/80 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
          {/* Floating decorations */}
          <motion.span
            animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl absolute top-16 left-8 md:left-24 pointer-events-none"
          >🌸</motion.span>
          <motion.span
            animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
            className="text-4xl absolute top-24 right-8 md:right-24 pointer-events-none"
          >🦋</motion.span>
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
            className="text-3xl absolute bottom-36 left-12 md:left-32 pointer-events-none"
          >💕</motion.span>
          <motion.span
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, delay: 0.8 }}
            className="text-3xl absolute bottom-44 right-12 md:right-32 pointer-events-none"
          >✨</motion.span>

          {/* Main card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass rounded-3xl p-8 md:p-12 max-w-xl w-full shadow-2xl"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm font-medium tracking-widest uppercase text-[#C25E7A] mb-2"
            >✨ Happy 22nd Birthday! ✨</motion.p>

            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, type: 'spring', bounce: 0.4 }}
              className="font-dancing text-5xl md:text-7xl font-bold text-[#C25E7A] glow-pink leading-tight mb-2"
            >{BIRTHDAY.nickname}</motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm text-[#3A5A8C] mb-8"
            >{BIRTHDAY.name}</motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              <CountdownTimer />
            </motion.div>
          </motion.div>

          {/* Next stage CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="mt-10"
          >
            <NextStageButton to="/garden" label="Mulai Jalan-jalan 🌸" />
            <p className="text-center text-xs text-[#C25E7A]/50 mt-4 pointer-events-none">
              Yuk lihat ada apa aja di dalem...
            </p>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  )
}
