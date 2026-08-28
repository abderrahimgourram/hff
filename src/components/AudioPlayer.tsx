import { useState, useEffect, useRef } from 'react';
import { Music, Music2 } from 'lucide-react';
import { motion } from 'motion/react';

// A beautifully crafted generative ambient synthesizer 
// using the native Web Audio API - pure "Code as Art".
class GenerativeAmbientSynth {
  ctx: AudioContext | null = null;
  masterGain: GainNode | null = null;
  reverb: ConvolverNode | null = null;
  isPlaying: boolean = false;
  timeoutId: any = null;

  init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.5; // Master volume
    
    this.reverb = this.ctx.createConvolver();
    this.generateReverb();
    
    this.reverb.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  generateReverb() {
    if (!this.ctx || !this.reverb) return;
    const length = this.ctx.sampleRate * 5; // 5 second reverb tail
    const impulse = this.ctx.createBuffer(2, length, this.ctx.sampleRate);
    for (let i = 0; i < 2; i++) {
      const channel = impulse.getChannelData(i);
      for (let j = 0; j < length; j++) {
        // Exponential decay for a natural, cavernous reverb sound
        channel[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / length, 4);
      }
    }
    this.reverb.buffer = impulse;
  }

  playNote = () => {
    if (!this.isPlaying || !this.ctx || !this.reverb) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Ethereal pentatonic frequencies (A Maj / F# min)
    const freqs = [220.00, 246.94, 277.18, 329.63, 369.99, 440.00, 493.88, 554.37, 659.25, 739.99];
    osc.frequency.value = freqs[Math.floor(Math.random() * freqs.length)];
    // Mix sine and triangle waves for a soft, Rhodes-like chime
    osc.type = Math.random() > 0.5 ? 'sine' : 'triangle';

    filter.type = 'lowpass';
    filter.frequency.value = 600 + Math.random() * 1000;

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.reverb);

    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    // Slow Attack
    gain.gain.linearRampToValueAtTime(0.03 + Math.random() * 0.05, now + 3); 
    // Long Release
    gain.gain.linearRampToValueAtTime(0, now + 9); 

    osc.start(now);
    osc.stop(now + 9);

    // Schedule next note randomly to create an organic soundscape
    if (this.isPlaying) {
      this.timeoutId = setTimeout(this.playNote, 1000 + Math.random() * 3000);
    }
  }

  start() {
    this.init();
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume();
    }
    if (!this.isPlaying) {
      this.isPlaying = true;
      this.playNote();
      // Play a second concurrent note layer for harmony
      setTimeout(this.playNote, 1500); 
    }
  }

  stop() {
    this.isPlaying = false;
    clearTimeout(this.timeoutId);
    if (this.ctx?.state === 'running') {
      this.ctx.suspend();
    }
  }
}

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const synthRef = useRef<GenerativeAmbientSynth | null>(null);

  useEffect(() => {
    synthRef.current = new GenerativeAmbientSynth();
    return () => {
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, []);

  const togglePlay = () => {
    if (!synthRef.current) return;
    
    if (isPlaying) {
      synthRef.current.stop();
    } else {
      synthRef.current.start();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      onClick={togglePlay}
      className="fixed top-6 right-6 z-50 p-4 rounded-full glass hover:bg-white/10 transition-colors box-glow"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      aria-label="Toggle ambient music"
    >
      {isPlaying ? (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Music className="w-6 h-6 text-pink-300" />
        </motion.div>
      ) : (
        <Music2 className="w-6 h-6 text-white/70" />
      )}
    </motion.button>
  );
}
