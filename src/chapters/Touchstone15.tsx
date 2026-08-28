import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { magicData } from '../data/magicData';

export function Touchstone15({ onNext }: { onNext: () => void }) {
  const [activeCompliment, setActiveCompliment] = useState<string | null>(null);
  const [complimentPosition, setComplimentPosition] = useState({ x: 0, y: 0 });
  const [usedIndices, setUsedIndices] = useState<Set<number>>(new Set());

  const handleTouch = (e: React.TouchEvent | React.MouseEvent) => {
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    // Get a random compliment that hasn't been used recently
    let index = Math.floor(Math.random() * magicData.touchstone.compliments.length);
    if (usedIndices.size >= magicData.touchstone.compliments.length) {
      setUsedIndices(new Set([index]));
    } else {
      while (usedIndices.has(index)) {
        index = Math.floor(Math.random() * magicData.touchstone.compliments.length);
      }
      setUsedIndices(prev => new Set(prev).add(index));
    }

    setComplimentPosition({ x: clientX, y: clientY });
    setActiveCompliment(magicData.touchstone.compliments[index]);

    // Auto dismiss
    setTimeout(() => {
      setActiveCompliment(null);
    }, 3000);
  };

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-10 overflow-hidden w-full h-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute top-20 text-center px-4 w-full">
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-white/60 font-light"
        >
          المسي الرقم لاكتشاف جمالك...
        </motion.p>
      </div>

      <motion.div
        className="relative z-20 cursor-pointer select-none touch-none"
        onTouchStart={handleTouch}
        onMouseDown={handleTouch}
        animate={{ 
          scale: [1, 1.05, 1],
          filter: ['drop-shadow(0 0 20px rgba(255,182,193,0.4))', 'drop-shadow(0 0 40px rgba(255,182,193,0.8))', 'drop-shadow(0 0 20px rgba(255,182,193,0.4))']
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        whileTap={{ scale: 0.95 }}
      >
        <h1 className="text-[12rem] font-bold font-cairo leading-none text-transparent bg-clip-text bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-300"
            style={{ textShadow: '0 0 30px rgba(255,192,203,0.5)' }}>
          15
        </h1>
      </motion.div>

      <AnimatePresence>
        {activeCompliment && (
          <motion.div
            key={activeCompliment}
            initial={{ opacity: 0, scale: 0.5, x: complimentPosition.x - 100, y: complimentPosition.y - 150 }}
            animate={{ opacity: 1, scale: 1, y: complimentPosition.y - 250 }}
            exit={{ opacity: 0, y: complimentPosition.y - 300, filter: 'blur(10px)' }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="fixed z-30 pointer-events-none"
            style={{ left: 0, top: 0 }}
          >
            <div className="glass px-6 py-3 rounded-full text-lg text-glow text-center whitespace-nowrap border-pink-300/30">
              {activeCompliment}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="absolute bottom-12 flex flex-col items-center cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -10, 0] }}
        transition={{ delay: 3, y: { repeat: Infinity, duration: 1.5 } }}
        onClick={onNext}
      >
        <span className="text-sm font-light text-white/50 mb-2">تابعي الرحلة</span>
      </motion.div>
    </motion.div>
  );
}
