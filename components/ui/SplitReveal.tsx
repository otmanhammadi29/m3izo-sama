'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

interface SplitRevealProps {
  text: string;
  splitBy?: 'chars' | 'words';
  className?: string;
  delay?: number;
}

export function SplitReveal({ text, splitBy = 'words', className, delay = 0 }: SplitRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.registerPlugin(ScrollTrigger);
    
    const elements = containerRef.current.querySelectorAll('.split-item');
    
    gsap.fromTo(elements, 
      { y: '100%', opacity: 0 },
      { 
        y: '0%', 
        opacity: 1, 
        duration: 0.8, 
        stagger: splitBy === 'chars' ? 0.02 : 0.05,
        ease: 'power4.out',
        delay,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        }
      }
    );

  }, [splitBy, delay]);

  const items = splitBy === 'chars' ? text.split('') : text.split(' ');

  return (
    <div ref={containerRef} className={`${className} flex flex-wrap`} aria-label={text}>
      {items.map((item, index) => (
        <span key={index} className="overflow-hidden inline-block border-none mx-[0.1em]">
          <span className="split-item inline-block transform translate-y-full opacity-0">
            {item === ' ' ? '\u00A0' : item}
          </span>
        </span>
      ))}
    </div>
  );
}
