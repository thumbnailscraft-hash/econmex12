import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'motion/react';

export const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Use a simple lerp for smooth scrolling
  const scrollY = useMotionValue(0);
  const springY = useSpring(scrollY, { damping: 30, stiffness: 100, mass: 1 });

  useEffect(() => {
    const handleScroll = () => {
      scrollY.set(-window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollY]);

  return (
    <motion.div
      ref={containerRef}
      style={{ y: springY }}
      className="fixed top-0 left-0 w-full will-change-transform"
    >
      {children}
    </motion.div>
  );
};

export const SmoothScrollWrapper = ({ children }: { children: React.ReactNode }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [pageHeight, setPageHeight] = useState(0);

  useEffect(() => {
    const resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        setPageHeight(entry.contentRect.height);
      }
    });
    if (scrollRef.current) resizeObserver.observe(scrollRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.height = `${pageHeight}px`;
  }, [pageHeight]);

  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { damping: 20, stiffness: 100, mass: 0.5 });
  const y = useTransform(smoothY, (value) => -value);

  return (
    <motion.div
      ref={scrollRef}
      style={{ y }}
      className="fixed top-0 left-0 w-full will-change-transform"
    >
      {children}
    </motion.div>
  );
};
