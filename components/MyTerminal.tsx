'use client';

import React, { useState, useRef } from "react";
import { motion, useSpring } from "motion/react";
import { Terminal } from "./ui/terminal";

export default function TerminalInspiracao() {
  const springConfig = { stiffness: 150, damping: 15 };
  const translateX = useSpring(0, springConfig);
  const translateY = useSpring(0, springConfig);
  
  const terminalRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!terminalRef.current) return;

    const rect = terminalRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let vecX = centerX - event.clientX;
    let vecY = centerY - event.clientY;

    const distance = Math.sqrt(vecX * vecX + vecY * vecY);
    const radius = 200; 

    if (distance < radius) {
      if (distance > 0) {
        vecX /= distance;
        vecY /= distance;
      }

      const power = (radius - distance) / radius; 
      const pushFactor = 250; 

      translateX.set(vecX * power * pushFactor);
      translateY.set(vecY * power * pushFactor);
    } else {
      translateX.set(0);
      translateY.set(0);
    }
  };

  const handleMouseLeave = () => {
    translateX.set(0);
    translateY.set(0);
  };

  const steps = [
    { text: "Creating...", color: "text-blue-400", font: "font-sans" },
    { text: "Innovating...", color: "text-purple-400", font: "font-serif" },
    { text: "Programming...", color: "text-emerald-400", font: "font-mono" },
  ];

  return (
    <div className="w-full flex flex-col items-center py-12">
      <div 
        className="p-2" // Área de ativação
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: 1000 }}
      >
        <motion.div
          ref={terminalRef}
          style={{ 
            x: translateX, 
            y: translateY,
          }}
          className="will-change-transform" 
        >
          <Terminal className="w-[80vw] md:w-[500px] shadow-2xl border border-white/10 bg-[#0a0a0a] rounded-lg">
            {steps.map((step, index) => (
              <motion.p
                key={index}
                className={`text-left indent-8 ${step.color} ${step.font} text-xl md:text-2xl mt-4`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.8, duration: 0.5 }}
              >
                {step.text}
              </motion.p>
            ))}
          </Terminal>
        </motion.div>
      </div>
    </div>
  );
}