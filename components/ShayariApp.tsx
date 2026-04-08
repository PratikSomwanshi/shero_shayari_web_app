'use client';

import { useState, useEffect } from 'react';
import ShayariCard from './ShayariCard';
import BackgroundWrapper from './BackgroundWrapper';
import { Loader2, Lock } from 'lucide-react';
import Link from 'next/link';

type Shayari = {
  id: string;
  content: string;
  translation: string | null;
  author: string;
};

export default function ShayariApp({ initialShayaris }: { initialShayaris: Shayari[] }) {
  const [shayaris, setShayaris] = useState<Shayari[]>(initialShayaris);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [fontIndex, setFontIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialShayaris.length === 0) {
      setLoading(true);
      fetch('/api/shayari')
        .then(res => res.json())
        .then(data => {
          setShayaris(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [initialShayaris]);

  const handleNext = () => {
    if (shayaris.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % shayaris.length);
    setBgIndex((prev) => prev + 1);
    setFontIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (shayaris.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + shayaris.length) % shayaris.length);
    setBgIndex((prev) => Math.max(0, prev - 1));
    setFontIndex((prev) => Math.max(0, prev - 1));
  };

  const handleRandom = () => {
    if (shayaris.length <= 1) return;
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * shayaris.length);
    } while (newIndex === currentIndex);
    setCurrentIndex(newIndex);
    setBgIndex((prev) => prev + Math.floor(Math.random() * 3) + 1);
    setFontIndex((prev) => prev + Math.floor(Math.random() * 3) + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <Loader2 className="animate-spin text-white w-12 h-12" />
      </div>
    );
  }

  if (shayaris.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-2xl font-light">
        No shayaris available.
      </div>
    );
  }

  return (
    <BackgroundWrapper bgIndex={bgIndex}>
      <Link 
        href="/admin" 
        className="absolute top-4 left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/50 hover:text-white backdrop-blur-md transition-all z-20"
        title="Admin Panel"
      >
        <Lock size={20} />
      </Link>
      
      <div className="absolute top-4 right-4 text-white/50 text-sm tracking-widest uppercase z-20">
        {currentIndex + 1} / {shayaris.length}
      </div>
      
      <ShayariCard 
        shayari={shayaris[currentIndex]} 
        onNext={handleNext} 
        onPrev={handlePrev}
        onRandom={handleRandom}
        fontIndex={fontIndex}
      />
    </BackgroundWrapper>
  );
}