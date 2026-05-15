'use client';

import { Home, Coffee, UtensilsCrossed, GalleryHorizontal, MapPin, Instagram, Twitter, Menu } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export function NavBar() {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (navRef.current) {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'scrolled', targets: navRef.current },
        onUpdate: (self) => {
          if (self.progress > 0) {
            navRef.current?.classList.add('bg-bone/90', 'backdrop-blur-md', 'border-b-2', 'border-saffron');
            navRef.current?.classList.remove('bg-transparent', 'border-transparent');
          } else {
            navRef.current?.classList.remove('bg-bone/90', 'backdrop-blur-md', 'border-b-2', 'border-saffron');
            navRef.current?.classList.add('bg-transparent', 'border-transparent');
          }
        }
      });
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const IconProps = {
    className: "w-5 h-5 text-ink transition-colors duration-200 hover:text-saffron cursor-pointer"
  };

  return (
    <nav 
      ref={navRef}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 bg-transparent border-b-2 border-transparent transition-all duration-300"
    >
      {/* Left Icons */}
      <div className="hidden md:flex items-center gap-6" data-cursor="hover">
        <Link href="/"><Home {...IconProps} /></Link>
        <Link href="#coffee"><Coffee {...IconProps} /></Link>
        <Link href="#food"><UtensilsCrossed {...IconProps} /></Link>
        <Link href="#atmosphere"><GalleryHorizontal {...IconProps} /></Link>
        <Link href="#map"><MapPin {...IconProps} /></Link>
      </div>

      {/* Mobile Menu Icon (Left) */}
      <div className="md:hidden"></div>

      {/* Center Logo */}
      <div 
        className="flex flex-col items-center justify-center cursor-pointer group" 
        onClick={scrollToTop}
        data-cursor="hover"
      >
        <span className="font-arabic font-bold text-2xl text-gold leading-none group-hover:text-terracotta transition-colors">م٣يزو</span>
        <span className="font-japanese font-black text-xs text-gold tracking-widest leading-none mt-1 group-hover:text-terracotta transition-colors">メイゾ様</span>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-6" data-cursor="hover">
        <div className="hidden md:flex items-center gap-6">
          <a href="#" target="_blank" rel="noopener noreferrer"><Instagram {...IconProps} /></a>
          <a href="#" target="_blank" rel="noopener noreferrer"><Twitter {...IconProps} /></a>
        </div>
        <button onClick={() => {}} aria-label="Menu">
          <Menu {...IconProps} />
        </button>
      </div>
    </nav>
  );
}
