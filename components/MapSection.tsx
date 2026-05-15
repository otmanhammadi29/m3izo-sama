'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Phone, Instagram, MapPin as MapPinIcon, Compass } from 'lucide-react';

const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false });

// Leaflet styles need to be loaded, we will just use a generic layout since we can't easily auto-import leaflet css here without errors if not configured. 
// A raw iframe or bare leaflet is fine. We will use a simple react-leaflet implementation.

export function MapSection() {
  const position: [number, number] = [31.9539, -5.0599]; // Fes approximate
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section id="map" className="w-full min-h-[80vh] flex flex-col md:flex-row bg-ink border-b border-bone/10 relative z-10">
      
      {/* Left Text Panel */}
      <div className="w-full md:w-1/3 bg-bone p-12 md:p-24 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 text-saffron/20 rotate-45 pointer-events-none">
          <Compass className="w-64 h-64 animate-[spin_60s_linear_infinite]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-baseline gap-4 mb-8">
            <h2 className="font-display text-8xl text-saffron leading-none tracking-wider">FES</h2>
            <span className="font-arabic text-6xl text-navy">فاس</span>
          </div>

          <div className="font-body text-ink/80 space-y-2 mb-12 text-lg">
             <p className="font-bold text-navy">M3IZO SAMA</p>
             <p>14 Derb El Miter,</p>
             <p>Tala&apos;a Kebira, Fes Medina</p>
             <p className="font-japanese text-sm mt-2 text-terracotta">フェズ・メディナ 旧市街</p>
          </div>

          <table className="w-full font-mono text-sm mb-12">
            <tbody>
              <tr className="border-b border-ink/10">
                <td className="py-3 text-saffron font-bold">MON-THU</td>
                <td className="py-3 text-right">08:00 - 20:00</td>
              </tr>
              <tr className="border-b border-ink/10">
                <td className="py-3 text-saffron font-bold">FRI</td>
                <td className="py-3 text-right text-terracotta font-bold">14:00 - 22:00</td>
              </tr>
              <tr>
                <td className="py-3 text-saffron font-bold">SAT-SUN</td>
                <td className="py-3 text-right">09:00 - 22:00</td>
              </tr>
            </tbody>
          </table>

          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 rounded-full border-2 border-navy flex items-center justify-center text-navy hover:bg-navy hover:text-bone transition-colors" data-cursor="hover">
              <Phone size={20} />
            </a>
            <a href="#" className="w-12 h-12 rounded-full border-2 border-terracotta flex items-center justify-center text-terracotta hover:bg-terracotta hover:text-bone transition-colors" data-cursor="hover">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-ink/20 flex flex-wrap gap-4 items-center relative z-10">
           <span className="font-display text-xl text-navy">FIND US</span>
           <span className="text-saffron">✦</span>
           <span className="font-arabic text-xl font-bold text-terracotta">اجدنا</span>
           <span className="text-saffron">✦</span>
           <span className="font-japanese text-sm font-bold text-navy">見つけてください</span>
        </div>
      </div>

      {/* Right Map */}
      <div className="w-full md:w-2/3 h-[50vh] md:h-auto bg-ash relative group">
        <div className="absolute inset-0 pointer-events-none z-10 border-8 border-ink/20 mix-blend-overlay" />
        
        {mounted ? (
          <MapContainer 
            center={position} 
            zoom={16} 
            scrollWheelZoom={false}
            className="w-full h-full z-0"
            style={{ background: '#2C2A24' }} 
            zoomControl={false}
          >
            {/* Using CartoDB Dark Matter tile for a dark aesthetic to match 'ink' color somewhat */}
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {/* Need a simple circle marker instead of custom SVG for ease here without leaflet css */}
             <Marker position={position} opacity={0}>
              <Popup>
                <div className="text-center font-display text-lg px-2">
                  <span className="text-navy">M3IZO SAMA</span>
                  <br />
                  <span className="font-arabic text-terracotta">معيزو ساما</span>
                </div>
              </Popup>
            </Marker>
          </MapContainer>
        ) : null}
        
        {/* Custom Marker Overlay centered */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 flex flex-col items-center">
            <div className="w-12 h-12 bg-bone rounded-full flex items-center justify-center shadow-lg border-2 border-saffron mb-2">
               <svg viewBox="0 0 40 40" className="w-6 h-6 text-terracotta">
                 <path d="M20,4 L23,13 L32,13 L25,19 L28,28 L20,22 L12,28 L15,19 L8,13 L17,13 Z" fill="currentColor"/>
               </svg>
            </div>
            <div className="w-2 h-2 bg-saffron rounded-full animate-ping" />
        </div>
        
      </div>
    </section>
  );
}
