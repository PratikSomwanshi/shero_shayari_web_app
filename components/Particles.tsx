'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  size: number;
  startX: number;
  startY: number;
  moveX: number;
  moveY: number;
  duration: number;
  delay: number;
}

export default function Particles() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles on the client side to avoid hydration mismatch
    const generatedParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1, // 1px to 4px diameter
      startX: Math.random() * 100, // 0 to 100vw
      startY: Math.random() * 100, // 0 to 100vh
      moveX: (Math.random() - 0.5) * 20, // drift left or right by up to 10vw
      moveY: -(Math.random() * 40 + 20), // float upwards by 20vh to 60vh
      duration: Math.random() * 15 + 15, // animation lasts 15s to 30s
      delay: -Math.random() * 30, // start at random points in the animation loop
    }));
    
    setParticles(generatedParticles);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-[5] overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-white rounded-full shadow-[0_0_8px_2px_rgba(255,255,255,0.6)]"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.startX}%`,
            top: `${p.startY}%`,
          }}
          animate={{
            x: [`0vw`, `${p.moveX}vw`],
            y: [`0vh`, `${p.moveY}vh`],
            opacity: [0, Math.random() * 0.5 + 0.3, 0], // Peak opacity between 0.3 and 0.8
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}