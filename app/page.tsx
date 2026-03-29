"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import HomePage from "@/components/HomePage"
import InterludePage from "@/components/Interlude"
import WorksPage from "@/components/WorksPage"
import { IconCloud } from "@/components/IconCloud"

export default function Home() {
  const containerRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  const homeScale = useTransform(scrollYProgress, [0, 0.33], [1, 0.2])
  const homeOpacity = useTransform(scrollYProgress, [0, 0.33], [1, 0])
  const homeBlur = useTransform(scrollYProgress, [0, 0.33], ["blur(0px)", "blur(12px)"])

  const interludeY = useTransform(scrollYProgress, [0, 0.33], ["100vh", "0vh"])
  const interludeScale = useTransform(scrollYProgress, [0.33, 0.66], [1,1])
  const interludeOpacity = useTransform(scrollYProgress, [0.33, 0.66], [1, 0])
  const interludeBlur = useTransform(scrollYProgress, [0.33, 0.66], ["blur(0px)", "blur(12px)"])

  const worksY = useTransform(scrollYProgress, [0.33, 0.66], ["100vh", "0vh"])

  return (
    <main ref={containerRef} className="bg-black relative h-[300vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        <motion.section
          style={{
            scale: homeScale,
            opacity: homeOpacity,
            filter: homeBlur,
          }}
          className="absolute inset-0 flex flex-col origin-center"
        >
          <HomePage />
        </motion.section>

        <motion.section
          style={{
            y: interludeY,
            scale: interludeScale,
            opacity: interludeOpacity,
            filter: interludeBlur,
          }}
          className="absolute inset-0 flex flex-col origin-center bg-black shadow-[0_0_50px_rgba(0,0,0,0.8)]"
        >
          <InterludePage />
        </motion.section>
        
        <motion.section
          style={{
            y: worksY,
          }}
          className="absolute inset-0 flex flex-col origin-center bg-black shadow-[0_0_50px_rgba(0,0,0,0.8)]"
        >
          <WorksPage />
        </motion.section>
        
      </div>
    </main>
  )
}