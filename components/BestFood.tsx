'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ZelligeBg } from './ui/ZelligeBg';

const DISHES = [
  {
    ar: "مسمن بينديكت",
    en: "Msemen Benedict",
    desc: "Traditional msemen · Poached egg · Argan hollandaise · Preserved lemon",
    price: "60 DH",
    category: "الصباح · MORNING",
    img: "https://picsum.photos/seed/msemen/800/1000" // using picsum since frames aren't available
  },
  {
    ar: "أونيغيري بريوات",
    en: "Onigiri Briouates",
    desc: "Japanese rice triangles · Kefta filling · Sesame · Charmoula dip",
    price: "45 DH",
    category: "بعد الظهر · AFTERNOON",
    img: "https://picsum.photos/seed/onigiri/800/1000"
  },
  {
    ar: "باو طاجين",
    en: "Tagine Bao",
    desc: "Steamed bao buns · Slow-braised lamb · Ras el hanout · Pickled daikon",
    price: "75 DH",
    category: "بعد الظهر · AFTERNOON",
    img: "https://picsum.photos/seed/bao/800/1000"
  }
];

export function BestFood() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const panels = sectionRef.current.querySelectorAll('.food-panel');
    panels.forEach((panel) => {
      gsap.from(panel, {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: { 
          trigger: panel, 
          start: "top 80%" 
        }
      });
    });
  }, []);

  return (
    <section id="food" ref={sectionRef} className="w-full bg-ink relative">
      {DISHES.map((dish, i) => {
        const isOdd = i % 2 !== 0;
        return (
          <div key={i} className="food-panel relative min-h-screen w-full flex items-center justify-center py-24 px-6 overflow-hidden border-b-2 border-bone/10" style={{ clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)" }}>
            <ZelligeBg opacity={0.03} color="#F4EDD8" />
            
            <div className={`container mx-auto max-w-7xl flex flex-col ${isOdd ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 relative z-10`}>
              
              {/* Image Side */}
              <div className="w-full md:w-1/2 relative aspect-[4/5] overflow-hidden manga-border group">
                <div className="absolute inset-0 bg-navy/20 z-10 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute inset-0 halftone z-20" />
                <img 
                  src={dish.img} 
                  alt={dish.en}
                  className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
                />
                <div className={`absolute bottom-6 ${isOdd ? 'left-6' : 'right-6'} z-30 font-display text-8xl text-bone/20 select-none`}>
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2 flex flex-col items-start gap-6">
                
                <div className="bg-terracotta px-6 py-3 -skew-x-[6deg] manga-border">
                  <h3 className="font-arabic text-4xl md:text-5xl text-bone skew-x-[6deg]" dir="rtl">{dish.ar}</h3>
                </div>
                
                <h4 className="font-display text-5xl md:text-6xl text-bone tracking-wide">{dish.en}</h4>
                
                <ul className="flex flex-col gap-3 mt-4">
                  {dish.desc.split('·').map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 font-body text-bone/80 text-lg">
                      <span className="text-saffron text-sm">✦</span>
                      {item.trim()}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center justify-between w-full max-w-sm border-t-2 border-bone/20 pt-8">
                  <div className="border-2 border-saffron px-6 py-2 bg-saffron/10 font-mono text-2xl font-bold text-saffron">
                    {dish.price}
                  </div>
                  
                  <div className="w-24 h-24 rounded-full bg-bone text-terracotta flex items-center justify-center font-arabic text-center leading-tight shadow-lg rotate-12">
                    <span className="max-w-[70%]">{dish.category.split('·')[0]}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
