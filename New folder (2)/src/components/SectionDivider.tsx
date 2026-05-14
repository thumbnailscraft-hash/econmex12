import { motion } from 'motion/react';

export const SectionDivider = () => {
  return (
    <div className="w-full h-px relative overflow-hidden my-12">
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.8, 0, 0.2, 1] }}
        className="absolute inset-0 bg-white"
      />
      <motion.div
        animate={{ opacity: [0.2, 1, 0.2], x: ['-100%', '200%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
      />
    </div>
  );
};
