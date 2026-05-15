'use client';

import { cn } from "@/lib/utils";

export function Badge({ className }: { className?: string }) {
  const text = "م٣يزو ساما · メイゾ様 · EST. 2024 · ";
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  return (
    <div 
      className={cn("relative w-24 h-24 rounded-full border-2 border-saffron flex items-center justify-center cursor-default", className)}
      data-cursor="hover"
      style={{
        animation: 'spin 20s linear infinite',
      }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        div[data-cursor="hover"]:hover {
          animation-play-state: paused !important;
        }
      `}} />
      <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100">
        <path
          id="badge-text-path"
          d={`M 50, 50 m -${radius}, 0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          fill="none"
        />
        <text className="font-display text-[11px] tracking-widest fill-ink uppercase">
          <textPath href="#badge-text-path" startOffset="0%" textLength={circumference}>
            {text}
          </textPath>
        </text>
      </svg>
      {/* Center dot/star */}
      <div className="w-2 h-2 bg-terracotta rounded-full rotate-45 transform" />
    </div>
  );
}
