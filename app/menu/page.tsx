'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Search, UtensilsCrossed, Leaf, Droplets, Sun, Moon } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { Badge } from '@/components/ui/Badge';
import { ZelligeBg } from '@/components/ui/ZelligeBg';
import { MoroccanArch } from '@/components/ui/MoroccanArch';
import gsap from 'gsap';

const CATEGORIES = [
  { id: 'all', name: 'ALL', icon: Search, ar: 'الكل' },
  { id: 'coffee', name: 'COFFEE', icon: Coffee, ar: 'قهوة' },
  { id: 'matcha', name: 'MATCHA', icon: Leaf, ar: 'شاي' },
  { id: 'cold', name: 'COLD', icon: Droplets, ar: 'بارد' },
  { id: 'morning', name: 'MORNING', icon: Sun, ar: 'الصباح' },
  { id: 'afternoon', name: 'AFTERNOON', icon: Moon, ar: 'بعد الظهر' },
];

const MENU_ITEMS = [
  { id: 1, ar: "مسمن بينديكت", en: "Msemen Benedict", desc: "Traditional msemen · Poached egg · Argan hollandaise", price: "60 DH", category: "morning", catName: "MORNING" },
  { id: 2, ar: "أونيغيري بريوات", en: "Onigiri Briouates", desc: "Japanese rice triangles · Kefta filling · Sesame", price: "45 DH", category: "afternoon", catName: "AFTERNOON" },
  { id: 3, ar: "المطشى الأطلسي", en: "Atlasi Matcha Latte", desc: "Ceremonial matcha · Spearmint · Atlas mountain honey", price: "45 DH", category: "matcha", catName: "MATCHA" },
  { id: 4, ar: "إسبريسو رأس الحانوت", en: "Ras el Hanout Espresso", desc: "Double espresso · Blend of 27 spices", price: "30 DH", category: "coffee", catName: "COFFEE" },
  { id: 5, ar: "فراب أركان ماتشا", en: "Argan Matcha Frappe", desc: "Ceremonial matcha · Argan milk · Ice", price: "50 DH", category: "cold", catName: "COLD" },
  { id: 6, ar: "باو طاجين", en: "Tagine Bao", desc: "Steamed bao buns · Slow-braised lamb", price: "75 DH", category: "afternoon", catName: "AFTERNOON" },
  { id: 7, ar: "جيوكورو الدار البيضاء", en: "Casablanca Gyokuro", desc: "Cold-steeped gyokuro · Rose water", price: "55 DH", category: "matcha", catName: "MATCHA" },
  { id: 8, ar: "كولدبرو مدينة فاس", en: "Fes Old Brew", desc: "18-hr cold brew · Fig · Black sesame", price: "45 DH", category: "cold", catName: "COLD" },
];

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredItems = MENU_ITEMS.filter(item => activeFilter === 'all' || item.category === activeFilter);

  useEffect(() => {
    // Simple entry animation for cards when filter changes
    if (sectionRef.current) {
      const cards = sectionRef.current.querySelectorAll('.menu-card');
      gsap.fromTo(cards, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out", clearProps: "all" }
      );
    }
  }, [activeFilter]);

  return (
    <main className="w-full min-h-screen bg-bone zellige-pattern flex flex-col pt-24">
      {/* Header */}
      <header className="w-full flex flex-col items-center justify-center py-12 relative border-b-2 border-ink">
        <ZelligeBg opacity={0.03} color="#1E2B5E" />
        <h1 className="font-display text-8xl md:text-9xl text-navy skew-italic mb-2">FULL MENU</h1>
        <p className="font-arabic text-3xl text-saffron">القائمة الكاملة</p>
        <div className="absolute top-8 right-8 z-20">
          <Badge />
        </div>
      </header>

      <div className="flex flex-col lg:flex-row flex-1">
        
        {/* Sidebar / Filters */}
        <aside className="w-full lg:w-64 shrink-0 border-r-2 border-ink bg-cream p-8 sticky top-20 h-auto lg:h-[calc(100vh-80px)] overflow-y-auto z-10 flex flex-row lg:flex-col gap-4 overflow-x-auto">
           {CATEGORIES.map(cat => {
             const Icon = cat.icon;
             const isActive = activeFilter === cat.id;
             return (
               <button 
                 key={cat.id}
                 onClick={() => setActiveFilter(cat.id)}
                 className={`flex items-center gap-4 px-4 py-3 rounded-full md:rounded-none whitespace-nowrap transition-colors duration-200 border-2 lg:border-l-4 lg:border-y-0 lg:border-r-0 ${isActive ? 'bg-terracotta text-bone border-terracotta' : 'bg-transparent text-ink border-ink hover:bg-ink/5'}`}
                 data-cursor="hover"
               >
                 <Icon size={18} />
                 <span className="font-display tracking-widest text-lg pt-1">{cat.name}</span>
               </button>
             );
           })}
        </aside>

        {/* Menu Grid */}
        <div ref={sectionRef} className="flex-1 p-8 md:p-12 lg:p-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 content-start min-h-screen">
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
               <motion.div 
                 layout
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 exit={{ scale: 0.8, opacity: 0 }}
                 transition={{ type: "spring" }}
                 key={item.id} 
                 className="menu-card bg-cream manga-border p-6 w-full relative flex flex-col transition-transform duration-300 hover:-translate-y-2 group cursor-pointer"
                 data-cursor="hover"
               >
                 {/* Top Decor */}
                 <div className="flex justify-between items-start mb-6">
                   <div className="text-saffron">
                     <svg width="20" height="20" viewBox="0 0 40 40">
                       <path d="M20,4 L23,13 L32,13 L25,19 L28,28 L20,22 L12,28 L15,19 L8,13 L17,13 Z" fill="currentColor"/>
                     </svg>
                   </div>
                   <div className="font-mono text-[10px] font-bold text-navy border border-navy px-2 py-1 uppercase tracking-widest bg-bone">
                     {item.catName}
                   </div>
                 </div>

                 {/* Image */}
                 <div className="w-full aspect-video bg-ash relative overflow-hidden arch-clip mb-6">
                   <div className="absolute inset-0 bg-navy/20 mix-blend-multiply group-hover:bg-transparent transition-colors z-10" />
                   <img src={`https://picsum.photos/seed/menu${item.id}/600/400`} alt={item.en} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                 </div>

                 {/* Content */}
                 <div className="flex-1 flex flex-col justify-between gap-4">
                   <div>
                     <h3 className="font-arabic font-bold text-2xl text-navy leading-none mb-2" dir="rtl">{item.ar}</h3>
                     <h4 className="font-display text-2xl text-terracotta leading-none tracking-wide skew-italic">{item.en}</h4>
                     
                     <div className="mt-4 flex flex-wrap gap-2 items-center font-body text-xs text-ink/70">
                       {item.desc.split('·').map((ing, i, arr) => (
                         <span key={i} className="flex items-center">
                           {ing.trim()}
                           {i < arr.length - 1 && <span className="text-saffron ml-2">·</span>}
                         </span>
                       ))}
                     </div>
                   </div>

                   {/* Price Badge */}
                   <div className="self-end border-2 border-saffron bg-bone px-4 py-2 font-mono font-bold text-saffron text-xl mt-4 group-hover:bg-saffron group-hover:text-bone transition-colors">
                     {item.price}
                   </div>
                 </div>

                 {/* Hover Glow */}
                 <div className="absolute inset-0 -z-10 rounded-lg blur-xl bg-saffron/0 group-hover:bg-saffron/20 transition-colors duration-500" />
               </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      <Footer />
    </main>
  );
}
