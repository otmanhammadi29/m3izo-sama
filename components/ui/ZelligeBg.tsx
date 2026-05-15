export function ZelligeBg({ opacity = 0.06, color = '#C1432A' }: { opacity?: number, color?: string }) {
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, zIndex: 0, pointerEvents: 'none' }}>
      <defs>
        <pattern id="zellige-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path 
            d="M20,4 L23,13 L32,13 L25,19 L28,28 L20,22 L12,28 L15,19 L8,13 L17,13 Z"
            fill="none" 
            stroke={color} 
            strokeWidth="0.8" 
          />
          <rect 
            x="16" y="16" width="8" height="8" 
            fill="none" 
            stroke={color}
            strokeWidth="0.5" 
            transform="rotate(45 20 20)" 
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#zellige-pattern)" />
    </svg>
  );
}
