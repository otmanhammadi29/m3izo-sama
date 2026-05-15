'use client';

import { cn } from "@/lib/utils";

interface KatakanaRailProps {
  text?: string;
  position?: 'left' | 'right';
  className?: string;
  style?: React.CSSProperties;
}

export function KatakanaRail({ 
  text = 'メイゾ・カフェ・サフラン・テラコッタ', 
  position = 'right',
  className,
  style
}: KatakanaRailProps) {
  return (
    <div 
      className={cn(
        "hidden lg:block absolute top-0 bottom-0 z-10 pointer-events-none select-none overflow-hidden h-full flex flex-col justify-center",
        position === 'left' ? 'left-6' : 'right-6',
        className
      )}
      style={{ writingMode: 'vertical-rl', ...style }}
    >
      <span className="font-japanese font-black text-xs text-saffron/40 tracking-widest leading-none">
        {text}
      </span>
    </div>
  );
}
