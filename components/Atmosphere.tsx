'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export function Atmosphere() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;
    
    // Check reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
       return;
    }

    const mm = gsap.matchMedia();
    
    mm.add("(min-width: 768px)", () => {
      gsap.registerPlugin(ScrollTrigger);

      const track = trackRef.current;
      if (!track) return;
      const trackWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;

      gsap.to(track, {
        x: -(trackWidth - viewportWidth),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${trackWidth}`
        }
      });
    });

    return () => mm.revert();
  }, []);

  const frames = [30, 60, 90, 120, 150, 180, 210, 235];

  return (
    <section id="atmosphere" ref={containerRef} className="w-full bg-ink overflow-hidden py-24 md:py-0 border-y-8 border-saffron relative z-10">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-arabic text-[30vw] text-bone/5 pointer-events-none select-none z-0">
        أجواء
      </div>

      <div ref={trackRef} className="flex flex-col md:flex-row items-center justify-center md:justify-start h-full md:min-h-screen px-6 md:px-24 gap-12 md:gap-24 w-fit relative z-10">
        
        {frames.map((frame, i) => {
          // precalculate random jitter once
          const rotate = (Math.sin(frame) * 4).toFixed(2); 
          const yOffset = (Math.cos(frame) * 20).toFixed(2);

          return (
            <div 
              key={i} 
              className="w-full max-w-[320px] md:w-[400px] shrink-0 bg-cream manga-border p-4 pb-20 relative flex flex-col transition-transform duration-500 hover:scale-105"
              style={{ transform: `rotate(${rotate}deg) translateY(${yOffset}px)` }}
              data-cursor="hover"
            >
              <div className="w-full aspect-[4/3] bg-ink overflow-hidden relative">
                 <img src={`https://picsum.photos/seed/frame${frame}/800/600`} alt={`Frame ${frame}`} className="w-full h-full object-cover grayscale opacity-80 mix-blend-screen" />
                 {/* Red Moroccan Arch Overlay */}
                 <div className="absolute top-0 right-0 w-24 h-24 bg-terracotta arch-clip translate-x-4 -translate-y-4 mix-blend-multiply opacity-80" />
              </div>
              
              {/* Tape corners */}
              <div className="absolute -top-4 left-4 w-12 h-4 bg-saffron/80 -rotate-12 backdrop-blur-sm" />
              <div className="absolute top-4 -right-4 w-12 h-4 bg-terracotta/80 rotate-45 backdrop-blur-sm" />

              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                <span className="font-mono text-ink/60 text-sm font-bold tracking-wider">
                  FRAME {String(frame).padStart(3, '0')} / 240
                </span>
                <span className="font-arabic text-xl text-navy">م٣يزو ساما</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
