'use client';

import { MagneticButton } from './ui/MagneticButton';
import { Badge } from './ui/Badge';
import { ZelligeBg } from './ui/ZelligeBg';

export function CTA() {
  return (
    <section className="relative w-full h-[80vh] bg-bone flex items-center justify-center overflow-hidden z-10 border-b-2 border-ink">
      <ZelligeBg opacity={0.06} color="#C1432A" />
      
      {/* Giant Background Star */}
      <div className="absolute -bottom-1/4 -right-1/4 w-[80vw] h-[80vw] pointer-events-none opacity-5">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-ink">
           <path d="M50,0 L58,35 L98,35 L65,58 L78,95 L50,72 L22,95 L35,58 L2,35 L42,35 Z" />
        </svg>
      </div>

      <div className="absolute top-12 right-12 z-20">
        <Badge />
      </div>

      <div className="flex flex-col items-center justify-center relative z-20 text-center gap-12">
        
        <div className="flex flex-col items-center -space-y-4 md:-space-y-8">
          <span className="font-arabic italic text-[14vw] md:text-[8vw] text-navy skew-italic pr-4">اكتشف</span>
          <span className="font-display text-[12vw] md:text-[10vw] text-terracotta leading-none tracking-tighter">THE MENU</span>
        </div>

        <p className="font-arabic text-2xl md:text-3xl text-saffron" dir="rtl">
          كل كوب قصة · <span className="font-japanese font-bold text-lg md:text-xl text-ink">Every cup, a story.</span>
        </p>

        <div className="mt-8">
          <MagneticButton href="/menu" size={160}>
            <span className="flex flex-col items-center gap-1">
              <span className="text-2xl">ENTER</span>
              <span className="text-xl">→</span>
            </span>
          </MagneticButton>
        </div>

      </div>
    </section>
  );
}
