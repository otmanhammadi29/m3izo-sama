'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface MarqueeProps {
  reverse?: boolean;
}

export function Marquee({ reverse = false }: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current || !containerRef.current) return;

    // Check reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const distance = textRef.current.offsetWidth / 2;
    
    gsap.to(textRef.current, {
      x: reverse ? distance : -distance,
      ease: 'none',
      duration: 20,
      repeat: -1,
    });
  }, [reverse]);

  const items = "م٣يزو ساما ・ مراكش × طوكيو ・ MASTERS OF COFFEE ・ メイゾ様 ・ EST. 2024 ・ سادة القهوة ・ コーヒーの師 ・ ".repeat(4).split('・');

  return (
    <div ref={containerRef} className="relative w-full h-16 md:h-24 bg-bone overflow-hidden flex items-center border-y-4 border-ink">
      <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-saffron -translate-y-1/2 z-0" />
      
      <div 
        ref={textRef} 
        className="flex whitespace-nowrap z-10 hover:[animation-play-state:paused]"
        data-cursor="hover"
      >
        {items.map((item, i) => (
          <span 
            key={i} 
            className="inline-flex items-center mx-4 font-display text-4xl md:text-6xl text-navy uppercase tracking-widest bg-bone px-2"
          >
            {/* If contains Arabic letters, use dir auto for correct rendering while keeping flex order */}
            <span dir="auto" className={item.match(/[\u0600-\u06FF]/) ? 'font-arabic font-bold pt-2' : item.match(/[\u30A0-\u30FF|\u4E00-\u9FAF]/) ? 'font-japanese font-black' : ''}>
              {item.trim()}
            </span>
            <span className="mx-4 text-saffron opacity-50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
