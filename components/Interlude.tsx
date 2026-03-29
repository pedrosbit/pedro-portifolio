"use client"

import { motion, Variants } from "framer-motion"
import { IconCloud } from "./IconCloud"
import { VideoText } from "./ui/video-text"

export default function InterludePage() {
  return (
    <section className="w-full h-full bg-black overflow-y-auto">

      <div className="relative h-screen w-full overflow-hidden shrink-0">
        {/* <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover blur-md scale-105"
        >
          <source src="/Videos/Projeto1.mp4" type="video/mp4" />
        </video> */}
        
        {/* <div className="opacity-0.2 absolute inset-0 z-2 flex items-center justify-center overflow-hidden scale-50">
            <VideoText src="/Videos/Projeto2.mp4">
                TECH
            </VideoText>
        </div> */}

        <div className="absolute inset-0 bg-black/60" />

        <div className="z-3 absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="scale-150 p-10">
                <IconCloud />
            </div>

            <h1 className="font-bold uppercase font-mono opacity-0.8">
                TECHNOLOGIES
            </h1>
        </div>

        
      </div>

    </section>
  )
}