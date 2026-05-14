import { useState, useEffect, useRef } from 'react';

const CHARS = '!@#$%^&*()_+{}:"<>?,./;\'[]\\-=`~';

export const ScrambleText = ({ text, delay = 0, duration = 1000 }: { text: string; delay?: number; duration?: number }) => {
  const [display, setDisplay] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let frame = 0;
    const totalFrames = duration / 16;
    const startTime = Date.now() + delay;

    const tick = () => {
      const now = Date.now();
      if (now < startTime) {
        requestAnimationFrame(tick);
        return;
      }

      const progress = Math.min((now - startTime) / duration, 1);
      
      const scrambled = text
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' ';
          if (progress > i / text.length) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      setDisplay(scrambled);

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    tick();
  }, [isVisible, text, delay, duration]);

  return <div ref={ref}>{display || text.split('').map(c => c === ' ' ? ' ' : CHARS[0]).join('')}</div>;
};
