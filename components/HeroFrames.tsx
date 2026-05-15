'use client';

import { useRef, useEffect, useState } from 'react';
import { useFramePreloader } from '@/lib/useFramePreloader';
import { useScrollFrame } from '@/lib/useScrollFrame';
import { KatakanaRail } from './ui/KatakanaRail';
import { SplitReveal } from './ui/SplitReveal';
import { MagneticButton } from './ui/MagneticButton';
import { HeroParticles } from './HeroParticles';
import gsap from 'gsap';
import { MoroccanArch } from './ui/MoroccanArch';

export function HeroFrames() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { images, progress } = useFramePreloader(240);
  const frameIndex = useScrollFrame(containerRef, 240, { scrub: 0.4 });
  const [curtainUp, setCurtainUp] = useState(false);

  useEffect(() => {
    // Curtain animation
    const tl = gsap.timeline({ onComplete: () => setCurtainUp(true) });
    tl.to('.curtain', { y: '-100%', duration: 1.4, ease: 'power4.inOut', delay: 0.5 });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw the image onto the canvas, covering it
    const drawImage = () => {
      // Find the closest loaded image if the current frame isn't loaded yet
      let img = images[frameIndex];
      let i = frameIndex;
      while (!img && i > 0) {
        i--;
        img = images[i];
      }
      if (!img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.width;
      const ih = img.height;
      const cr = cw / ch;
      const ir = iw / ih;

      let drawWidth = cw;
      let drawHeight = ch;
      let offsetX = 0;
      let offsetY = 0;

      if (ir > cr) {
        drawWidth = ih * cr;
        offsetX = (iw - drawWidth) / 2;
        ctx.drawImage(img, offsetX, 0, drawWidth, ih, 0, 0, cw, ch);
      } else {
        drawHeight = iw / cr;
        offsetY = (ih - drawHeight) / 2;
        ctx.drawImage(img, 0, offsetY, iw, drawHeight, 0, 0, cw, ch);
      }
    };

    // Fix high-DPI scaling
    const setCanvasSize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      drawImage();
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    return () => window.removeEventListener('resize', setCanvasSize);
  }, [frameIndex, images]);

  const scrollPercent = frameIndex / 239;

  return (
    <section ref={containerRef} className="relative w-full h-[300vh] md:h-[500vh] bg-ink">
      
      {/* Page Enter Curtain */}
      {!curtainUp && (
        <div className="curtain fixed inset-0 z-[1000] bg-bone flex flex-col items-center justify-center">
          <div className="flex flex-col items-center">
            <span className="font-arabic font-bold text-6xl text-gold mb-2">م٣يزو</span>
            <span className="font-japanese text-xl text-gold tracking-widest">メイゾ様</span>
          </div>
          <div className="absolute bottom-10 space-y-2 text-center w-48">
            <div className="h-1 bg-ink/10 rounded-full w-full overflow-hidden">
              <div 
                className="h-full bg-saffron transition-all duration-300"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <p className="font-mono text-xs text-ink/40">Loading {Math.round(progress * 100)}%</p>
          </div>
        </div>
      )}

      {/* Sticky Canvas Container */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          style={{ width: '100%', height: '100%' }}
        />
        <HeroParticles />
        
        {/* Overlays relative to scroll */}
        <div className="absolute inset-0 pointer-events-none z-20 container mx-auto px-6 max-w-7xl">
          
          {/* State 1: Title (0-15%) */}
          <div 
            className="absolute top-1/4 left-6 transition-opacity duration-500"
            style={{ opacity: scrollPercent < 0.20 ? 1 : 0, transform: `translateY(${scrollPercent * -100}px)` }}
          >
           <h1 className="font-arabic text-[18vw] leading-none text-bone drop-shadow-2xl opacity-90 relative">
            م٣يزو
            <span className="absolute -inset-4 bg-terracotta/20 blur-3xl -z-10 rounded-full mix-blend-screen" />
           </h1>
          </div>
          <KatakanaRail className="transition-opacity duration-500" text="メイゾ・カフェ・サフラン・テラコッタ" 
            style={{ opacity: scrollPercent < 0.20 ? 1 : 0 }} />

          {/* State 2: Masters of Coffee (15-40%) */}
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500"
            style={{ opacity: scrollPercent >= 0.15 && scrollPercent < 0.45 ? 1 : 0 }}
          >
            {scrollPercent >= 0.12 && (
              <div className="text-center space-y-4 filter drop-shadow-lg">
                <p className="font-arabic text-6xl md:text-8xl text-saffron">سادة القهوة</p>
                <SplitReveal text="MASTERS OF COFFEE" splitBy="chars" className="font-display text-4xl md:text-8xl text-bone justify-center skew-italic tracking-wider" />
              </div>
            )}
          </div>

          {/* State 3: Stats (40-65%) */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
            style={{ opacity: scrollPercent >= 0.40 && scrollPercent < 0.65 ? 1 : 0 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['240 FRAMES', '99 DRINKS', 'EST. 2024'].map((text, i) => (
                <div key={i} className="relative p-6 border-2 border-saffron bg-ink/40 backdrop-blur-md flex items-center justify-center -skew-x-[6deg]">
                  <span className="font-mono text-xl md:text-2xl text-bone font-bold tracking-widest">{text}</span>
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-terracotta" />
                </div>
              ))}
            </div>
          </div>

          {/* State 4: Categories Slide (65-85%) */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-500 gap-6 px-12"
            style={{ opacity: scrollPercent >= 0.60 && scrollPercent < 0.85 ? 1 : 0, transform: `scale(${0.9 + scrollPercent * 0.2})` }}
          >
             {['القهوة · CAFÉ', 'شاي · MATCHA', 'بارد · COLD'].map((item, i) => (
               <MoroccanArch key={i} className="w-32 h-48 md:w-48 md:h-72 bg-bone/90 backdrop-blur flex items-center justify-center text-center p-4">
                 <span className="font-arabic text-2xl md:text-3xl text-navy font-bold">{item.split('·')[0]}</span>
                 <br />
                 <span className="font-display text-xl md:text-2xl text-terracotta">{item.split('·')[1]}</span>
               </MoroccanArch>
             ))}
          </div>

          {/* State 5: final CTA (85-100%) */}
          <div 
            className="absolute bottom-1/4 left-0 right-0 flex flex-col items-center justify-center transition-opacity duration-500 pointer-events-auto"
            style={{ opacity: scrollPercent >= 0.80 ? 1 : 0 }}
          >
            <p className="font-arabic text-4xl text-bone mb-6 drop-shadow-md">اكتشف القائمة</p>
            <MagneticButton href="#menu" size={150}>
              <span className="flex flex-col items-center">
                <span className="text-xl">ENTER</span>
                <span className="text-sm">THE MENU →</span>
              </span>
            </MagneticButton>
          </div>

        </div>
      </div>
    </section>
  );
}
