import { useState, useEffect } from 'react';

export const Odometer = ({ value, duration = 2000 }: { value: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        startTime = performance.now();
        const animate = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          setCount(Math.floor(progress * numericValue));
          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };
        animationFrame = requestAnimationFrame(animate);
      }
    });

    const el = document.getElementById(`odo-${value}`);
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, [value, numericValue, duration]);

  return (
    <span id={`odo-${value}`} className="inline-block">
      {count.toLocaleString()}{suffix}
    </span>
  );
};
