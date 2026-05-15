'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClickable, setIsClickable] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Use refs for animation loop
  const requestRef = useRef<number>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIsMobile(prefersReducedMotion || window.matchMedia('(max-width: 768px)').matches || ('ontouchstart' in window));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
      
      const target = e.target as HTMLElement;
      const cursorState = target.closest('[data-cursor]')?.getAttribute('data-cursor');
      
      setIsHovered(cursorState === 'hover');
      setIsClickable(cursorState === 'click');
    };

    const updatePosition = () => {
      // Lerp
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * 0.1;
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * 0.1;
      setPosition({ x: currentPos.current.x, y: currentPos.current.y });
      requestRef.current = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', onMouseMove);
    requestRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isMobile, visible]);

  if (isMobile || !visible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[100] flex items-center justify-center font-japanese text-bone"
      animate={{
        x: position.x - (isHovered ? 24 : isClickable ? 32 : 6),
        y: position.y - (isHovered ? 24 : isClickable ? 32 : 6),
        width: isHovered ? 48 : isClickable ? 64 : 12,
        height: isHovered ? 48 : isClickable ? 64 : 12,
        backgroundColor: isHovered ? 'rgba(193, 67, 42, 0.5)' : isClickable ? 'rgba(212, 131, 42, 0.3)' : '#0F0C07',
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      style={{
        borderRadius: '50%',
      }}
    >
      {isHovered && <span className="text-[16px] leading-none">様</span>}
      {isClickable && <span className="text-[20px] font-display leading-none">×</span>}
    </motion.div>
  );
}
