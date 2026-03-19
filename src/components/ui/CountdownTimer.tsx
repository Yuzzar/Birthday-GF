import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BIRTHDAY } from '../../data/content'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, isToday: false })

  useEffect(() => {
    function calc() {
      const now = new Date().getTime()
      const target = BIRTHDAY.date.getTime()
      const diff = target - now

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true })
        return
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
        isToday: false,
      })
    }

    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [])

  if (timeLeft.isToday) {
    return (
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-center py-6"
      >
        <p className="font-dancing text-4xl md:text-6xl text-[#C25E7A] glow-pink">
          🎉 HARI INI HARIMU! 🎉
        </p>
        <p className="text-lg text-[#3A5A8C] mt-2 font-medium">Happy 22nd Birthday, Wulan! 🌸</p>
      </motion.div>
    )
  }

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ]

  return (
    <div className="text-center">
      <p className="text-sm text-[#3A5A8C] mb-3 font-medium tracking-widest uppercase">
        Menuju Hari Istimewa Wulan 🎂
      </p>
      <div className="flex gap-3 md:gap-5 justify-center">
        {units.map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center">
            <motion.div
              key={value}
              initial={{ rotateX: -90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              className="glass w-16 md:w-20 h-16 md:h-20 rounded-2xl flex items-center justify-center"
            >
              <span className="font-dancing text-3xl md:text-4xl font-bold text-[#C25E7A]">
                {pad(value)}
              </span>
            </motion.div>
            <span className="text-xs text-[#3A5A8C] mt-1 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
