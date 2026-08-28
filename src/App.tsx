import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ParticlesBackground } from './components/ParticlesBackground';
import { AudioPlayer } from './components/AudioPlayer';
import { Awakening } from './chapters/Awakening';
import { Countdown } from './chapters/Countdown';
import { Touchstone15 } from './chapters/Touchstone15';
import { Constellation } from './chapters/Constellation';
import { DigitalGift } from './chapters/DigitalGift';
import { HiddenEncore } from './chapters/HiddenEncore';

export default function App() {
  const [chapter, setChapter] = useState(0);
  
  const handleNext = () => {
    if (chapter < 5) {
      setChapter(prev => prev + 1);
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gradient-ethereal">
      <ParticlesBackground />
      <AudioPlayer />
      
      <motion.div className="w-full h-full">
        <AnimatePresence mode="wait">
          {chapter === 0 && <Awakening key="c0" onEnter={handleNext} />}
          {chapter === 1 && <Countdown key="c1" onNext={handleNext} />}
          {chapter === 2 && <Touchstone15 key="c2" onNext={handleNext} />}
          {chapter === 3 && <Constellation key="c3" onNext={handleNext} />}
          {chapter === 4 && <DigitalGift key="c4" onNext={handleNext} />}
          {chapter === 5 && <HiddenEncore key="c5" />}
        </AnimatePresence>
      </motion.div>
      
      {/* Chapter Indicator Dots (subtle) */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div 
            key={i} 
            className={`w-1.5 rounded-full transition-all duration-500 ${i === chapter ? 'h-6 bg-white shadow-[0_0_10px_white]' : 'h-1.5 bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  );
}

