import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/utils/cn';

type Variant = 'yellow' | 'red' | 'black' | 'paper' | 'outline-light' | 'outline-dark';

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type PosterButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_MAP: Record<Variant, string> = {
  yellow:
    'bg-[#F5E900] text-[#111111] border-2 border-[#111111] hover:bg-[#111111] hover:text-[#F5E900] shadow-[4px_4px_0_#111111] hover:shadow-[2px_2px_0_#111111]',
  red:
    'bg-[#D71935] text-[#F4F0E8] border-2 border-[#111111] hover:bg-[#111111] hover:text-[#F5E900] shadow-[4px_4px_0_#111111]',
  black:
    'bg-[#111111] text-[#F4F0E8] border-2 border-[#111111] hover:bg-[#F5E900] hover:text-[#111111] shadow-[4px_4px_0_#D71935]',
  paper:
    'bg-[#F4F0E8] text-[#111111] border-2 border-[#111111] hover:bg-[#F5E900] hover:text-[#111111] shadow-[4px_4px_0_#111111]',
  'outline-light':
    'bg-transparent text-[#F4F0E8] border-2 border-[#F4F0E8] hover:bg-[#F4F0E8] hover:text-[#111111]',
  'outline-dark':
    'bg-transparent text-[#111111] border-2 border-[#111111] hover:bg-[#111111] hover:text-[#F4F0E8]',
};

/**
 * Magnetic brutalist poster CTA button with spring feedback and micro-glide hover sweep.
 */
export function PosterButton({
  variant = 'yellow',
  className,
  children,
  ...rest
}: PosterButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const classes = cn(
    'group/btn relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden px-6 py-3.5 font-mono text-xs font-bold tracking-[0.14em] uppercase transition-all duration-200 [&>svg]:transition-transform [&>svg]:duration-200 group-hover/btn:[&>svg]:translate-x-0.5',
    VARIANT_MAP[variant],
    className
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={prefersReducedMotion ? undefined : { x: offset.x, y: offset.y }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.5 }}
      className="inline-block"
    >
      {'href' in rest && rest.href !== undefined ? (
        <a className={classes} {...rest}>
          {children}
        </a>
      ) : (
        <button
          className={classes}
          {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
