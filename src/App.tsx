import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Suspense, lazy, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import MusicPlayer from './components/ui/MusicPlayer'
import LoadingScreen from './components/ui/LoadingScreen'
import StageDots from './components/ui/StageDots'
import CountdownLock from './pages/CountdownLock'
import { BIRTHDAY } from './data/content'

const Intro    = lazy(() => import('./pages/Intro'))
const Welcome  = lazy(() => import('./pages/Home'))
const Surprise = lazy(() => import('./pages/Surprise'))
const Gallery  = lazy(() => import('./pages/Gallery'))
const Garden   = lazy(() => import('./pages/Garden'))
const Letter   = lazy(() => import('./pages/Letter'))
const GamesHub = lazy(() => import('./pages/Games/GamesHub'))
const QuizGame = lazy(() => import('./pages/Games/QuizGame'))
const ButterflyGame = lazy(() => import('./pages/Games/ButterflyGame'))
const MemoryGame    = lazy(() => import('./pages/Games/MemoryGame'))
const EmojiGame     = lazy(() => import('./pages/Games/EmojiGame'))
const PuzzleGame    = lazy(() => import('./pages/Games/PuzzleGame'))
const Cake     = lazy(() => import('./pages/Cake'))

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"         element={<Intro />} />
        <Route path="/welcome"  element={<Welcome />} />
        <Route path="/garden"   element={<Garden />} />
        <Route path="/gallery"  element={<Gallery />} />
        <Route path="/letter"   element={<Letter />} />
        <Route path="/games"    element={<GamesHub />} />
        <Route path="/games/quiz"      element={<QuizGame />} />
        <Route path="/games/butterfly" element={<ButterflyGame />} />
        <Route path="/games/memory"    element={<MemoryGame />} />
        <Route path="/games/emoji"     element={<EmojiGame />} />
        <Route path="/games/puzzle"    element={<PuzzleGame />} />
        <Route path="/surprise" element={<Surprise />} />
        <Route path="/cake"     element={<Cake />} />
        <Route path="*"         element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  const [isUnlocked, setIsUnlocked] = useState(() => Date.now() >= BIRTHDAY.date.getTime())

  if (!isUnlocked) {
    return <CountdownLock onUnlocked={() => setIsUnlocked(true)} />
  }

  return (
    <BrowserRouter>
      <MusicPlayer />
      <StageDots />
      <Suspense fallback={<LoadingScreen />}>
        <AnimatedRoutes />
      </Suspense>
    </BrowserRouter>
  )
}

export default App
