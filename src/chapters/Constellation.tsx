import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { magicData } from '../data/magicData';

export function Constellation({ onNext }: { onNext: () => void }) {
  const [activeWishIndex, setActiveWishIndex] = useState<number | null>(null);

  // Generate fixed positions for stars
  const stars = magicData.constellation.wishes.map((_, i) => {
    // Generate pseudo-random positions that look like a constellation
    const x = 20 + (i * 15) % 60; // Keep away from edges
    const y = 20 + (i * 25) % 50; 
    return { id: i, x, y };
  });

  return (
    <motion.div
      className="absolute inset-0 flex flex-col z-10 w-full h-full overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1.5 }}
    >
      <div className="absolute top-16 w-full text-center px-4">
        <motion.h2 
          className="text-xl font-light text-glow"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {magicData.constellation.title}
        </motion.h2>
      </div>

      <div className="relative flex-1 w-full mt-24">
        {/* Draw constellation lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
          {stars.map((star, i) => {
            if (i === stars.length - 1) return null;
            const nextStar = stars[i + 1];
            return (
              <motion.line
                key={`line-${i}`}
                x1={`${star.x}%`}
                y1={`${star.y}%`}
                x2={`${nextStar.x}%`}
                y2={`${nextStar.y}%`}
                stroke="white"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: i * 0.2 }}
              />
            );
          })}
        </svg>

        {stars.map((star, i) => (
          <motion.div
            key={star.id}
            className="absolute z-20 cursor-pointer"
            style={{ left: `${star.x}%`, top: `${star.y}%` }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.2, type: 'spring' }}
            onClick={() => setActiveWishIndex(i)}
          >
            <motion.div
              className="w-4 h-4 bg-white rounded-full box-glow"
              animate={{ 
                boxShadow: ['0 0 10px #fff', '0 0 30px #ffb6c1', '0 0 10px #fff']
              }}
              transition={{ duration: 2 + Math.random(), repeat: Infinity }}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeWishIndex !== null && (
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveWishIndex(null)}
          >
            <motion.div
              className="glass p-8 rounded-3xl max-w-sm text-center box-glow"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xl leading-relaxed font-cairo">
                {magicData.constellation.wishes[activeWishIndex]}
              </p>
              <button 
                className="mt-8 text-sm text-white/50 hover:text-white transition-colors"
                onClick={() => setActiveWishIndex(null)}
              >
                إغلاق
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="absolute bottom-12 w-full flex justify-center z-20 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -10, 0] }}
        transition={{ delay: 2, y: { repeat: Infinity, duration: 1.5 } }}
        onClick={onNext}
      >
        <span className="text-sm font-light text-white/50">تابعي الرحلة</span>
      </motion.div>
    </motion.div>
  );
}
