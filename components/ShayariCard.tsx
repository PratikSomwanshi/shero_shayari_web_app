'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';
import { useEffect } from 'react';
import { Noto_Sans_Devanagari, Yatra_One, Rozha_One } from 'next/font/google';
import clsx from 'clsx';

const notoSans = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '700'] });
const yatraOne = Yatra_One({ subsets: ['devanagari'], weight: ['400'] });
const rozhaOne = Rozha_One({ subsets: ['devanagari'], weight: ['400'] });

const fonts = [notoSans.className, yatraOne.className, rozhaOne.className];

type Shayari = {
  id: string;
  content: string;
  translation: string | null;
  author: string;
};

interface Props {
  shayari: Shayari;
  onNext: () => void;
  onPrev: () => void;
  onRandom: () => void;
  fontIndex: number;
}

export default function ShayariCard({ shayari, onNext, onPrev, onRandom, fontIndex }: Props) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev]);

  const selectedFont = fonts[fontIndex % fonts.length];

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[95vw] xl:max-w-7xl px-4 sm:px-12 h-full min-h-[50vh] mx-auto z-10">
      <div className="relative flex items-center justify-center w-full">
        <button 
          onClick={onPrev}
          className="absolute left-0 sm:-left-8 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all z-10"
        >
          <ChevronLeft size={32} />
        </button>

        <motion.div
          key={shayari.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-fit max-w-full bg-black/30 backdrop-blur-xl border border-white/20 p-6 sm:p-12 md:px-16 rounded-3xl shadow-2xl text-center flex flex-col items-center justify-center overflow-x-auto relative"
        >
          <p className={clsx("text-[clamp(1.25rem,3.5vw,3.5rem)] font-bold text-white mb-8 leading-relaxed drop-shadow-lg whitespace-nowrap", selectedFont)}>
            {shayari.content.split('\n').map((line, i) => (
              <span key={i} className="block mb-2">{line}</span>
            ))}
          </p>
          
          {shayari.translation && (
            <p className="text-lg sm:text-xl text-white/80 italic mb-6 font-light max-w-2xl">
              "{shayari.translation}"
            </p>
          )}
          
          <div className="mt-4 flex items-center justify-center space-x-2">
            <div className="h-[1px] w-8 bg-white/50" />
            <p className="text-xl font-medium text-white/90 tracking-wide uppercase text-sm">
              {shayari.author}
            </p>
            <div className="h-[1px] w-8 bg-white/50" />
          </div>
        </motion.div>

        <button 
          onClick={onNext}
          className="absolute right-0 sm:-right-8 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all z-10"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      {/* Random / Shuffle Button */}
      <motion.button
        onClick={onRandom}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="mt-8 flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/10 transition-colors shadow-lg"
        title="Get Random Shayari"
      >
        <Shuffle size={20} />
        <span className="font-medium tracking-wider uppercase text-sm">Random</span>
      </motion.button>
    </div>
  );
}