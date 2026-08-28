import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { magicData } from '../data/magicData';
import confetti from 'canvas-confetti';

export function Countdown({ onNext }: { onNext: () => void }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const target = new Date(magicData.targetDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance <= 0) {
        clearInterval(interval);
        if (!isReady) {
          setIsReady(true);
          triggerConfetti();
        }
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isReady]);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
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
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

  const TimeUnit = ({ value, label }: { value: number, label: string }) => (
    <div className="flex flex-col items-center mx-2">
      <motion.div 
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-16 h-16 sm:w-20 sm:h-20 glass rounded-2xl flex items-center justify-center text-3xl font-bold text-glow"
      >
        {value.toString().padStart(2, '0')}
      </motion.div>
      <span className="mt-2 text-sm text-white/70">{label}</span>
    </div>
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-10 w-full"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 1 }}
    >
      {!isReady ? (
        <div className="flex flex-col items-center">
          <motion.h2 
            className="text-2xl mb-12 font-cairo font-light text-glow text-center"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            يقترب الوقت...
          </motion.h2>
          <div className="flex flex-row-reverse justify-center items-center">
            <TimeUnit value={timeLeft.days} label={magicData.countdown.days} />
            <TimeUnit value={timeLeft.hours} label={magicData.countdown.hours} />
            <TimeUnit value={timeLeft.minutes} label={magicData.countdown.minutes} />
            <TimeUnit value={timeLeft.seconds} label={magicData.countdown.seconds} />
          </div>
          <motion.p
            className="mt-16 text-white/40 font-light text-sm text-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            الرحلة مغلقة حتى يحين الوقت الموعود...
          </motion.p>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-glow mb-8 text-pink-200">
              {magicData.countdown.ready}
            </h1>
          </motion.div>
          
          {/* Swipe up hint to continue (Only shows when ready) */}
          <motion.div 
            className="absolute bottom-12 flex flex-col items-center cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{ delay: 2, y: { repeat: Infinity, duration: 1.5 } }}
            onClick={onNext}
          >
            <span className="text-sm font-light text-white/80 mb-2">اضغطي هنا للمتابعة</span>
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1">
              <motion.div 
                className="w-1.5 h-1.5 bg-white/90 rounded-full"
                animate={{ y: [0, 20, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
