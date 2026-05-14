import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + Math.random() * 4;
      });
    }, 50);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-void z-[11000] flex flex-col items-center justify-center overflow-hidden"
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease: [0.8, 0, 0.1, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mb-8"
      >
        <div className="w-24 h-24 border-2 border-white flex items-center justify-center font-display font-bold text-3xl">
          EX
        </div>
      </motion.div>
      
      <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-white"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="mt-4 font-mono text-[10px] tracking-widest text-muted">
        SYSTEM BOOTING... {Math.round(progress)}%
      </div>
    </motion.div>
  );
};
