'use client';

import { SplitReveal } from './ui/SplitReveal';
import { ZelligeBg } from './ui/ZelligeBg';
import { MoroccanArch } from './ui/MoroccanArch';

export function MenuIntro() {
  return (
    <section className="relative w-full min-h-screen bg-bone zellige-pattern flex items-center justify-center py-24 overflow-hidden border-b-2 border-ink">
      <ZelligeBg opacity={0.05} color="#1E2B5E" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Column - Manga Graphic */}
        <div className="relative aspect-[3/4] w-full max-w-md mx-auto md:ml-auto">
          <MoroccanArch className="w-full h-full bg-navy flex items-center justify-center p-8 group manga-border overflow-hidden relative">
            {/* Speed lines */}
            <div className="absolute inset-0 speed-lines opacity-10 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none" />
            
            <div className="relative z-10 text-center flex flex-col gap-6">
              <span className="font-japanese text-6xl text-saffron writing-vertical-rl transform -rotate-12 group-hover:rotate-0 transition-transform duration-500">メイゾ様</span>
              <span className="font-arabic text-8xl text-bone drop-shadow-lg">م٣يزو</span>
            </div>
            
            {/* Corner tape decorations */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-terracotta -rotate-45 translate-x-8 -translate-y-8" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-saffron -rotate-45 -translate-x-8 translate-y-8" />
          </MoroccanArch>
        </div>

        {/* Right Column - Typography */}
        <div className="flex flex-col gap-8 max-w-xl">
          <div className="space-y-2">
            <p className="font-mono text-saffron font-bold tracking-widest text-sm">— EST. 2024</p>
            <SplitReveal 
              text="WHERE THE SOUK MEETS THE DOJO" 
              className="font-display text-5xl md:text-7xl text-ink leading-none skew-italic" 
            />
          </div>
          
          <div className="space-y-6">
             <p className="font-arabic text-2xl md:text-4xl text-navy leading-loose" dir="rtl">
              الدفاع الأحمر. الشاي الأخضر. نفس الروح.
            </p>
            <p className="font-body text-ink/80 text-lg leading-relaxed">
              A cup of harira. A bowl of miso. Both are home. We pour Moroccan warmth with Japanese precision. This isn&apos;t fusion for the sake of it&mdash;it&apos;s a dialogue between two ancient cultures that revere craftsmanship, hospitality, and the perfect brew.
            </p>
            <p className="font-japanese text-xl text-terracotta font-bold tracking-widest">
              二つの世界の対話。
            </p>
          </div>
          
          {/* Stamps */}
          <div className="flex gap-4 pt-8 border-t-2 border-ink/10">
             <div className="w-16 h-16 rounded-full border-2 border-navy flex items-center justify-center font-arabic text-xl text-navy font-bold">فاس</div>
             <div className="w-16 h-16 rounded-full border-2 border-terracotta flex items-center justify-center font-japanese text-xl text-terracotta font-bold">東京</div>
          </div>
        </div>

      </div>
    </section>
  );
}
