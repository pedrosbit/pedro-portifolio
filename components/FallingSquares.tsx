'use client';

import { useEffect, useRef } from 'react';

export default function FallingSquares() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const size = 25; 
    const borderRadius = 6; // Ajuste aqui para mais ou menos arredondado

    let cols = Math.ceil(width / size);
    let rows = Math.ceil(height / size);
    
    let bottomGrid = Array.from({ length: cols }, () => Array(rows).fill(0));
    const falling: { x: number; y: number; op: number; speed: number }[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      cols = Math.ceil(width / size);
      rows = Math.ceil(height / size);
      bottomGrid = Array.from({ length: cols }, () => Array(rows).fill(0));
    };

    window.addEventListener('resize', resize);
    resize();

    function drawRoundedRect(x: number, y: number, opacity: number) {
      const padding = 2;
      const drawSize = size - padding;
      
      ctx!.beginPath();
      ctx!.fillStyle = `rgba(160, 160, 160, ${opacity})`;
      ctx!.roundRect(x * size + 1, y * size + 1, drawSize, drawSize, borderRadius);
      ctx!.fill();
      ctx!.closePath();
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < 6; j++) {
          const op = 0.4 - (j * 0.06);
          if (op > 0) {
            drawRoundedRect(i, j, op * 0.3);
          }
        }
      }

      if (Math.random() < 0.08) {
        falling.push({
          x: Math.floor(Math.random() * cols),
          y: 5,
          op: Math.random() * 0.4 + 0.1,
          speed: Math.random() * 0.2 + 0.1
        });
      }

      for (let i = falling.length - 1; i >= 0; i--) {
        const sq = falling[i];
        sq.y += sq.speed;

        const cRow = Math.floor(sq.y);
        const nRow = cRow + 1;

        if (nRow >= rows || (bottomGrid[sq.x] && bottomGrid[sq.x][nRow] > 0)) {
          if (cRow < rows && bottomGrid[sq.x]) {
            bottomGrid[sq.x][cRow] = sq.op;
          }
          falling.splice(i, 1);
        } else {
          drawRoundedRect(sq.x, sq.y, sq.op);
        }
      }

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          if (bottomGrid[i][j] > 0) {
            drawRoundedRect(i, j, bottomGrid[i][j]);
          }
        }
      }

      requestAnimationFrame(draw);
    }

    draw();

    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0" 
    />
  );
}