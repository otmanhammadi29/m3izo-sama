'use client';

import { useState, useEffect, RefObject } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export function useScrollFrame(
  triggerRef: RefObject<HTMLElement | null>,
  frameCount: number,
  options: { scrub?: number | boolean; start?: string; end?: string; pin?: boolean } = {}
) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!triggerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const animation = gsap.to(
      { frame: 0 },
      {
        frame: frameCount - 1,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerRef.current,
          start: options.start || 'top top',
          end: options.end || 'bottom bottom',
          scrub: options.scrub ?? 0.4,
          pin: options.pin ?? false,
          onUpdate: (self) => {
            setFrame(Math.round(self.progress * (frameCount - 1)));
          },
        },
      }
    );

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [triggerRef, frameCount, options.start, options.end, options.scrub, options.pin]);

  return frame;
}
