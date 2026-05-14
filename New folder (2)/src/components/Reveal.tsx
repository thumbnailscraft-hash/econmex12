import React from 'react';
import { motion } from 'motion/react';

export const Reveal = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  return (
    <div className="relative overflow-hidden w-fit">
      <motion.div
        initial={{ y: '100%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay, ease: [0.8, 0, 0.1, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export const SectionReveal = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1.2, ease: [0.8, 0, 0.1, 1] }}
    >
      {children}
    </motion.div>
  );
};
