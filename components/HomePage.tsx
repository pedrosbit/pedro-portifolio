"use client"

import BlackGlitch from "@/components/BlackGlitch"
import TerminalInspiracao from "@/components/MyTerminal"
import FallingSquares from "@/components/FallingSquares"
import ContinueIndicator from "./ContinueIndicator"

export default function HomePage(){
    const title = "Pedro Bittencourt"

    return (
        <section>
            <div className="relative flex flex-col items-center justify-center min-h-screen bg-black text-center overflow-hidden">
                <FallingSquares />
                
                <div className="absolute w-[500px] h-[500px] bg-white/5 blur-3xl rounded-full animate-pulse z-0" />

                <div className="relative z-10 flex flex-col items-center w-full">
                    <BlackGlitch
                        className="text-5xl md:text-7xl lg:text-8xl font-bold text-white"
                        intensity={4}
                        speed={1}
                    >
                        {title.toUpperCase()}
                    </BlackGlitch>

                    <h2 className="mt-4 text-xl tracking-widest text-gray-400">
                        PROFESSIONAL PORTFOLIO
                    </h2>

                    <TerminalInspiracao />

                    <ContinueIndicator />
                </div>
            </div>
      </section>
    );
}