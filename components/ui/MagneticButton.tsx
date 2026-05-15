'use client';

import { useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  size?: number;
  onClick?: () => void;
}

export function MagneticButton({ children, className, href, size = 130, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Calculate distance from center
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Only pull if within radius
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    
    const maxRadius = size * 0.8; // 80px relative
    const maxTranslation = 20;

    if (distance < maxRadius) {
      const pullX = (distanceX / maxRadius) * maxTranslation;
      const pullY = (distanceY / maxRadius) * maxTranslation;
      x.set(pullX);
      y.set(pullY);
      setIsHovered(true);
    } else {
      x.set(0);
      y.set(0);
      setIsHovered(false);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const Content = (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={isHovered ? 'hover' : undefined}
      className={cn(
        "relative flex items-center justify-center rounded-full bg-terracotta text-bone font-display tracking-widest transition-colors z-10 font-bold",
        isHovered ? "bg-saffron" : "",
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return <Link href={href} className="inline-block" style={{ width: size, height: size }}>{Content}</Link>;
  }

  return (
    <div className="inline-block" style={{ width: size, height: size }}>
      {Content}
    </div>
  );
}
