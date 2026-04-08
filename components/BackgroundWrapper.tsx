'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Particles from './Particles';

// Replace these with actual image URLs or local public images
const BACKGROUNDS = [
  'https://images.unsplash.com/photo-1518599904199-0ca897819ddb?q=80&w=2000&auto=format&fit=crop', // Scenic mountains/mist
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop', // Abstract dark nature
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2000&auto=format&fit=crop', // Poetic landscape
  'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?q=80&w=2000&auto=format&fit=crop', // Starry night
];

export default function BackgroundWrapper({ children, bgIndex }: { children: React.ReactNode, bgIndex: number }) {
  const currentBg = BACKGROUNDS[bgIndex % BACKGROUNDS.length];

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBg}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${currentBg})` }}
        />
      </AnimatePresence>
      
      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />

      {/* Floating interactive particles */}
      <Particles />

      <main className="relative z-10 flex-grow flex items-center justify-center">
        {children}
      </main>
    </div>
  );
}