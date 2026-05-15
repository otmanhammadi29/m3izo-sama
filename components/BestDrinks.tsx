'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const DRINKS = [
  { ar: "المطشى الأطلسي", en: "Atlasi Matcha Latte", desc: "Ceremonial matcha · Spearmint · Atlas mountain honey", price: "45 DH" },
  { ar: "هوجيتشا الصحراء", en: "Sahara Hojicha", desc: "Roasted hojicha · Orange blossom water · Toasted sesame milk", price: "40 DH" },
  { ar: "جيوكورو الدار البيضاء", en: "Casablanca Gyokuro", desc: "Cold-steeped gyokuro · Rose water · Cardamom", price: "55 DH" },
  { ar: "إسبريسو رأس الحانوت", en: "Ras el Hanout Espresso", desc: "Double espresso · Blend of 27 spices · Moroccan beldi cup", price: "30 DH" },
  { ar: "أمريكانو مراكشي", en: "Marrakchi Americano", desc: "Espresso · Orange blossom water · Served long", price: "25 DH" },
  { ar: "فراب أركان ماتشا", en: "Argan Matcha Frappe", desc: "Ceremonial matcha · Argan milk · Ice", price: "50 DH" },
  { ar: "كولدبرو مدينة فاس", en: "Fes Old Brew", desc: "18-hr cold brew · Fig · Black sesame", price: "45 DH" }
];

export function BestDrinks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;
    
    // Check reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
       // Allow natural vertical scroll on mobile or reduced motion
       return;
    }

    // Only pin on desktop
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

  return (
    <section id="coffee" ref={containerRef} className="w-full bg-bone overflow-hidden border-t-8 border-navy relative">
      {/* Decorative vertical katakana */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 font-japanese text-9xl text-ink/5 writing-vertical-rl pointer-events-none select-none z-0">
        冷たいお茶
      </div>

      <div ref={trackRef} className="flex flex-col md:flex-row items-center h-full min-h-screen pl-6 md:pl-24 pr-6 md:pr-[20vw] py-24 gap-8 md:gap-12 w-fit relative z-10">
        
        {/* Intro Panel */}
        <div className="w-full md:w-[600px] shrink-0 space-y-8 pr-12">
          <h2 className="font-display text-8xl md:text-[120px] text-navy leading-[0.8] skew-italic">
            BEST<br/><span className="text-terracotta">DRINKS</span>
          </h2>
          <p className="font-arabic text-4xl text-saffron" dir="rtl">
            فنجان واحد · كل الدنيا
          </p>
          <p className="font-body text-xl text-ink max-w-sm">
            Swipe through our signature blends. From the Atlas mountains to Uji, Kyoto.
          </p>
        </div>

        {/* Drink Cards */}
        {DRINKS.map((drink, i) => (
          <div 
            key={i} 
            className="w-full max-w-[400px] md:w-[400px] h-[560px] shrink-0 bg-cream manga-border relative p-6 flex flex-col group transition-all duration-500 hover:-translate-y-2 cursor-pointer"
            data-cursor="hover"
          >
            {/* Top icon */}
            <div className="absolute top-4 left-4 text-saffron">
              <svg width="24" height="24" viewBox="0 0 40 40">
                <path d="M20,4 L23,13 L32,13 L25,19 L28,28 L20,22 L12,28 L15,19 L8,13 L17,13 Z" fill="currentColor"/>
              </svg>
            </div>
            
            {/* Category Stamp */}
            <div className="absolute top-4 right-4 w-12 h-12 rounded-full border border-navy text-navy flex items-center justify-center font-mono text-xs font-bold -rotate-12 bg-cream z-10">
              0{i+1}
            </div>

            {/* Image (Using picsum for demo) */}
            <div className="w-full h-[280px] mt-8 relative overflow-hidden arch-clip mb-6">
              <div className="absolute inset-0 bg-saffron/20 group-hover:bg-transparent transition-colors z-10 mix-blend-multiply" />
              <img src={`https://picsum.photos/seed/drink${i}/400/300`} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" alt={drink.en} />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-arabic font-bold text-2xl text-navy" dir="rtl">{drink.ar}</h3>
                <h4 className="font-display text-xl text-terracotta skew-italic tracking-wider mt-1">{drink.en}</h4>
                <p className="font-body text-sm text-ink/70 mt-3 leading-relaxed">{drink.desc}</p>
              </div>
              
              <div className="font-mono text-2xl font-bold text-saffron self-end mt-4">
                {drink.price}
              </div>
            </div>
            
            {/* Decorative bottom lines */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-saffron/30 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}
