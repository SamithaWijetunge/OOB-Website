import { useState, useEffect } from 'react';

export const useCountUp = (
  end: number,
  duration: number = 2000,
  start: number = 0,
  trigger: boolean = false
) => {
  const [count, setCount] = useState(start);
  
  useEffect(() => {
    if (!trigger) return;
    
    const startTime = performance.now();
    const startValue = start;
    const endValue = end;
    
    const updateCount = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const currentCount = Math.floor(startValue + (endValue - startValue) * easeOutExpo);
      setCount(currentCount);
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };
    
    requestAnimationFrame(updateCount);
  }, [end, duration, start, trigger]);
  
  return count;
};