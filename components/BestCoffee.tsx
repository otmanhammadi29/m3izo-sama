'use client';

import { MoroccanArch } from './ui/MoroccanArch';
import { Badge } from './ui/Badge';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export function BestCoffee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const cols = sectionRef.current.querySelectorAll('.editorial-col');
    
    gsap.fromTo(cols, 
      { clipPath: "inset(0 50% 0 50%)" },
      {
        clipPath: "inset(0 0% 0 0%)",
        duration: 1.5,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen bg-bone py-24 overflow-hidden">
      <div className="absolute inset-0 speed-lines opacity-5 pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="flex justify-between items-start mb-16">
          <div className="relative">
            <h2 className="font-display text-[15vw] leading-[0.8] text-navy skew-italic mix-blend-multiply">CAFÉ</h2>
            <span className="absolute top-1/2 left-1/4 -translate-y-1/2 font-arabic text-[12vw] text-terracotta/90 -rotate-12 select-none pointer-events-none">قهوة</span>
          </div>
          <Badge className="hidden md:flex mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          {/* Left: Image Column */}
          <div className="editorial-col relative w-full aspect-[3/4]">
            <MoroccanArch className="w-full h-full">
              <img src="https://picsum.photos/seed/pourover/1000/1200" alt="Coffee Pour" className="w-full h-full object-cover grayscale mix-blend-multiply opacity-80" />
            </MoroccanArch>
            <div className="absolute -bottom-6 -right-6 font-japanese text-8xl text-saffron font-black select-none pointer-events-none">
              淹れる
            </div>
          </div>

          {/* Right: Reviews Column */}
          <div className="editorial-col flex flex-col gap-12 pt-12 md:pt-24">
            
            {[
              { name: "YIRGACHEFFE WASHED", jp: "イルガチェフェ", score: 92, note: "Floral, Bergamot, Honey. Roasted light by our Kyoto partners." },
              { name: "ATLAS HONEY PROCESS", jp: "アトラス", score: 88, note: "Fig, Walnut, Dates. Sourced directly from local high-altitude farms." },
              { name: "M3IZO HOUSE BLEND", jp: "ハウスブレンド", score: 95, note: "Our signature clash. Dark chocolate, Cardamom, Orange blossom." }
            ].map((coffee, i) => (
              <div key={i} className="flex flex-col gap-4 border-b-2 border-ink/10 pb-8 group" data-cursor="hover">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="font-japanese text-sm text-saffron mb-1 tracking-widest">{coffee.jp}</h3>
                    <h4 className="font-display text-4xl text-ink tracking-wide">{coffee.name}</h4>
                  </div>
                  <div className="font-mono text-xl font-bold text-terracotta bg-bone px-2">{coffee.score}</div>
                </div>
                
                {/* Score Bar */}
                <div className="w-full h-1 bg-ink/10 overflow-hidden relative">
                  <div 
                    className="absolute top-0 left-0 h-full bg-saffron transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out" 
                    style={{ width: `${coffee.score}%` }}
                  />
                  {/* Initial state (pre-hover) */}
                  <div className="absolute top-0 left-0 h-full bg-navy" style={{ width: `${coffee.score}%`, opacity: 0.2 }} />
                </div>
                
                <p className="font-body text-ink/70 leading-relaxed font-medium">
                  {coffee.note}
                </p>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
