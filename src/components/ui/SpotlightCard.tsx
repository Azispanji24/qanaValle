import React, { useRef, useState } from 'react';
import { cn } from '@/utils/cn';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
  spotlightSize?: number;
  innerClassName?: string;
}

/**
 * Cursor-tracking spotlight card adapted from 21st.dev Spotlight pattern
 * to Qanavalle's Dark Luxury + Electric Blue surface system.
 */
export function SpotlightCard({
  children,
  className,
  innerClassName,
  spotlightColor = 'rgba(37, 99, 255, 0.22)',
  spotlightSize = 360,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-[rgba(148,163,184,0.16)] bg-[#090E17] transition-colors duration-300 hover:border-[rgba(59,130,246,0.4)]',
        className
      )}
      {...props}
    >
      {/* Border & ambient radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(${spotlightSize}px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      {/* Crisp subtle top-edge sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#67E8F9]/25 to-transparent opacity-60"
      />
      <div className={cn('relative z-10 h-full w-full', innerClassName)}>
        {children}
      </div>
    </div>
  );
}
