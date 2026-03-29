'use client';

import { motion } from "motion/react";

export default function ContinueIndicator() {
  return (
    <div className="flex items-center justify-center gap-2 pointer-events-none select-none">
      
<motion.span
        className="text-2xl text-gray-400 font-mono"
        
        animate={{ 
          y: [0, 8, 0],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ↓ SHOW MORE  ↓
      </motion.span>
    </div>
  );
}