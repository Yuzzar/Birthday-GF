import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface GameScore {
  quiz: number
  butterfly: number
  memory: number
  emoji: number
  puzzle: number
}

interface AppState {
  musicOn: boolean
  hasVisited: boolean
  surpriseShown: boolean
  gameScores: GameScore
  candlesBlown: boolean
  gamesCompleted: string[]
  gardenCompleted: boolean
  setMusicOn: (on: boolean) => void
  toggleMusic: () => void
  setHasVisited: () => void
  setSurpriseShown: () => void
  updateScore: (game: keyof GameScore, score: number) => void
  blowCandles: () => void
  markGameCompleted: (game: string) => void
  setGardenCompleted: () => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      musicOn: false,
      hasVisited: false,
      surpriseShown: false,
      candlesBlown: false,
      gamesCompleted: [],
      gardenCompleted: false,
      gameScores: { quiz: 0, butterfly: 0, memory: 0, emoji: 0, puzzle: 0 },

      setMusicOn: (on) => set({ musicOn: on }),
      toggleMusic: () => set((s) => ({ musicOn: !s.musicOn })),
      setHasVisited: () => set({ hasVisited: true }),
      setSurpriseShown: () => set({ surpriseShown: true }),
      updateScore: (game, score) =>
        set((s) => ({
          gameScores: {
            ...s.gameScores,
            [game]: Math.max(s.gameScores[game], score),
          },
        })),
      blowCandles: () => set({ candlesBlown: true }),
      markGameCompleted: (game) =>
        set((s) => ({
          gamesCompleted: s.gamesCompleted.includes(game)
            ? s.gamesCompleted
            : [...s.gamesCompleted, game],
        })),
      setGardenCompleted: () => set({ gardenCompleted: true }),
    }),
    { name: 'wulan-birthday-store' }
  )
)
