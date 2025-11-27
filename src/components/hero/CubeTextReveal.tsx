import { useState, useEffect } from 'react';

interface CubeTextRevealProps {
  text: string;
  letterDelay?: number;
  startDelay?: number;
}

export const CubeTextReveal = ({ 
  text, 
  letterDelay = 400,
  startDelay = 2000 
}: CubeTextRevealProps) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;
    
    if (visibleCount < text.length) {
      const timer = setTimeout(() => {
        setVisibleCount(prev => prev + 1);
      }, letterDelay);
      
      return () => clearTimeout(timer);
    }
  }, [started, visibleCount, text.length, letterDelay]);

  return (
    <span className="inline-flex flex-wrap justify-center">
      {text.split('').map((char, index) => (
        <span
          key={index}
          className={`inline-block transition-all duration-500 ${
            index < visibleCount 
              ? 'opacity-100 transform translate-y-0 scale-100' 
              : 'opacity-0 transform translate-y-4 scale-75'
          }`}
          style={{
            transitionDelay: `${index * 30}ms`,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};
