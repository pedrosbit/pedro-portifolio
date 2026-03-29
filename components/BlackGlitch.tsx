"use client"

import { useEffect, useState } from "react"

type BlackGlitchProps = {
  children: string
  className?: string
  intensity?: number
  speed?: number
}

export default function BlackGlitch({
  children,
  className = "",
  intensity = 6,
  speed = 120
}: BlackGlitchProps) {
  const [glitches, setGlitches] = useState<
    { top: number; left: number; width: number; height: number }[]
  >([])

  useEffect(() => {
    const interval = setInterval(() => {
      const newGlitches = Array.from({ length: intensity }).map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        width: 20 + Math.random() * 80,
        height: 5 + Math.random() * 15
      }))
      setGlitches(newGlitches)

      setTimeout(() => setGlitches([]), speed / 2)
    }, speed)

    return () => clearInterval(interval)
  }, [intensity, speed])

  return (
    <span className={`relative inline-block ${className}`}>
      {/* texto base */}
      <span className="relative z-10 text-white font-bold">
        {children}
      </span>

      {/* blocos glitch */}
      {glitches.map((g, i) => (
        <span
          key={i}
          className="absolute z-20 bg-white mix-blend-difference"
          style={{
            top: `${g.top}%`,
            left: `${g.left}%`,
            width: `${g.width}px`,
            height: `${g.height}px`
          }}
        />
      ))}

      {/* duplicação leve
      <span className="absolute top-0 left-0 text-white opacity-60 translate-x-[2px] -translate-y-[2px]">
        {children}
      </span> */}
    </span>
  )
}