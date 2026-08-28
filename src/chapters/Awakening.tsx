import { motion } from 'motion/react';
import { magicData } from '../data/magicData';

export function Awakening({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center z-10 cursor-pointer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 1.5 }}
      onClick={onEnter}
    >
      <motion.div
        animate={{ 
          boxShadow: ['0 0 20px rgba(255,255,255,0.2)', '0 0 60px rgba(255,255,255,0.6)', '0 0 20px rgba(255,255,255,0.2)']
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="w-32 h-32 rounded-full border border-white/20 flex items-center justify-center mb-8 glass"
      >
        <div className="w-4 h-4 bg-white rounded-full animate-ping" />
      </motion.div>
      
      <motion.h1 
        className="text-2xl font-cairo font-light tracking-wider text-center px-8 text-glow"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        {magicData.awakening.prompt}
      </motion.h1>
    </motion.div>
  );
}
