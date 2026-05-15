import { cn } from "@/lib/utils";

interface MoroccanArchProps {
  className?: string;
  variant?: 'full' | 'outline';
  color?: string;
  children?: React.ReactNode;
}

export function MoroccanArch({ className, variant = 'full', color = '#C1432A', children }: MoroccanArchProps) {
  if (variant === 'full') {
    return (
      <div 
        className={cn("relative overflow-hidden", className)}
        style={{
          clipPath: "path('M 0,100% L 0,40% Q 50%,0% 100%,40% L 100%,100% Z')"
        }}
      >
        {children}
      </div>
    );
  }

  // Outline variant using SVG
  return (
    <div className={cn("relative", className)}>
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path 
          d="M 0,100 L 0,40 Q 50,0 100,40 L 100,100" 
          fill="none" 
          stroke={color} 
          strokeWidth="1" 
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {children}
    </div>
  );
}
