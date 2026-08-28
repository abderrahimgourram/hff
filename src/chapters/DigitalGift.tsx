import { useState } from 'react';
import { motion } from 'motion/react';
import { magicData } from '../data/magicData';
import confetti from 'canvas-confetti';

export function DigitalGift({ onNext }: { onNext: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    
    // Confetti explosion
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-10 w-full h-full"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1 }}
    >
      {!isOpen ? (
        <motion.div
          className="flex flex-col items-center justify-center cursor-pointer"
          onClick={handleOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div 
            className="relative w-48 h-48 mb-12"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            {/* SVG Gift Box */}
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
              <rect x="40" y="80" width="120" height="90" rx="8" fill="rgba(255,255,255,0.1)" stroke="white" strokeWidth="4"/>
              <rect x="30" y="50" width="140" height="30" rx="4" fill="rgba(255,255,255,0.2)" stroke="white" strokeWidth="4"/>
              {/* Ribbon */}
              <rect x="90" y="50" width="20" height="120" fill="#FFB6C1" />
              {/* Bow */}
              <path d="M100 50 C80 20, 40 40, 80 60 L100 50" fill="#FFB6C1" stroke="white" strokeWidth="2"/>
              <path d="M100 50 C120 20, 160 40, 120 60 L100 50" fill="#FFB6C1" stroke="white" strokeWidth="2"/>
            </svg>
            
            {/* Glow effect */}
            <motion.div 
              className="absolute inset-0 rounded-full bg-pink-300/20 blur-3xl -z-10"
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </motion.div>
          <motion.p 
            className="text-xl font-light text-glow"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            {magicData.gift.hint}
          </motion.p>
        </motion.div>
      ) : (
        <motion.div
          className="flex flex-col items-center justify-center p-8 max-w-md"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="glass p-8 rounded-3xl text-center box-glow mb-12">
            <h2 className="text-2xl font-cairo leading-loose">
              {magicData.gift.message}
            </h2>
          </div>
          
          <motion.button
            className="px-8 py-3 rounded-full glass hover:bg-white/10 transition-colors"
            onClick={onNext}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
          >
            ما زال هناك شيء أخير...
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
}
