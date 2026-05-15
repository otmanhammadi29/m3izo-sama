import { Instagram, Twitter, Github } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-navy text-bone relative overflow-hidden z-10 pt-24 pb-8">
      
      {/* Vertical katakana right */}
      <div className="absolute right-6 top-0 bottom-0 pointer-events-none select-none flex items-center justify-center writing-vertical-rl">
        <span className="font-japanese font-black text-6xl text-bone/5 tracking-widest">
          メイゾ様
        </span>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-16 mb-24">
          
          {/* Logo / Tagline */}
          <div className="flex flex-col">
            <span className="font-arabic font-bold text-6xl text-gold leading-none">م٣يزو</span>
            <span className="font-japanese font-black text-2xl text-gold tracking-widest mt-2">メイゾ様</span>
            <span className="font-display tracking-widest text-lg text-bone/60 mt-6 mt-8">مراكش × طوكيو</span>
          </div>

          {/* Links */}
          <div className="flex flex-col md:flex-row gap-12 md:gap-24">
            <div className="flex flex-col gap-4 font-display text-2xl tracking-widest text-bone">
              <Link href="/menu" className="hover:text-saffron transition-colors w-fit" data-cursor="hover">MENU</Link>
              <Link href="#coffee" className="hover:text-saffron transition-colors w-fit" data-cursor="hover">STORY</Link>
            </div>
            <div className="flex flex-col gap-4 font-display text-2xl tracking-widest text-bone">
              <Link href="#map" className="hover:text-saffron transition-colors w-fit" data-cursor="hover">VISIT</Link>
              <Link href="#contact" className="hover:text-saffron transition-colors w-fit" data-cursor="hover">CONTACT</Link>
            </div>
          </div>

          {/* Socials */}
          <div className="flex gap-6">
            {[Instagram, Twitter, Github].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 rounded-full border border-bone/20 flex items-center justify-center hover:border-saffron hover:text-saffron transition-colors" data-cursor="hover">
                <Icon size={20} />
              </a>
            ))}
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-saffron mb-8 opacity-50" />

        {/* Bottom Strip */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs text-bone/40">
          <p>© 2024 M3IZO SAMA</p>
          <div className="flex gap-4">
            <span>ALL RIGHTS RESERVED</span>
            <span>·</span>
            <span className="font-arabic">جميع الحقوق محفوظة</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
