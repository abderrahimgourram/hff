import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { magicData } from '../data/magicData';

export function HiddenEncore() {
  const [revealed, setRevealed] = useState(false);
  const [pulsePosition, setPulsePosition] = useState({ x: 50, y: 90 });

  // Optional: Randomize the pulse position slightly to make it feel organic
  useEffect(() => {
    if (!revealed) {
      const interval = setInterval(() => {
        setPulsePosition({
          x: 40 + Math.random() * 20, // Between 40% and 60%
          y: 85 + Math.random() * 10, // Between 85% and 95%
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [revealed]);

  return (
    <motion.div
      className="absolute inset-0 w-full h-full z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, backgroundColor: revealed ? 'rgba(0,0,0,0.8)' : 'rgba(0,0,0,0)' }}
      transition={{ duration: 2 }}
    >
      <AnimatePresence>
        {!revealed && (
          <motion.div
            className="absolute w-12 h-12 rounded-full cursor-pointer flex items-center justify-center"
            style={{ left: `${pulsePosition.x}%`, top: `${pulsePosition.y}%`, transform: 'translate(-50%, -50%)' }}
            onClick={() => setRevealed(true)}
            exit={{ opacity: 0, scale: 0 }}
          >
            <motion.div 
              className="w-4 h-4 bg-white/50 rounded-full"
              animate={{ 
                scale: [1, 2.5, 1],
                opacity: [0.7, 0, 0.7]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {revealed && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center p-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 2 }}
          >
            <p className="text-2xl font-cairo leading-loose whitespace-pre-line text-glow">
              {magicData.encore.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
