import React, { useRef, useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export const Magnetic = ({ children, distance = 80 }: { children: React.ReactNode; distance?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < distance) {
      x.set(dx * 0.4);
      y.set(dy * 0.4);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  useEffect(() => {
    // Disable on touch
    if (window.matchMedia('(pointer: coarse)').matches) return;
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      className="magnetic"
    >
      {children}
    </motion.div>
  );
};
