import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left';
}

/**
 * Reliable mask wipe reveal adapted from 21st.dev Mask Reveal pattern.
 * Uses generous rootMargin IntersectionObserver so fast anchor jumps never clip content.
 */
export function MaskReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: MaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState<boolean>(() => Boolean(prefersReducedMotion));

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: '180px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const hiddenClip =
    direction === 'up'
      ? 'inset(24% 0% 0% 0%)'
      : 'inset(0% 24% 0% 0%)';

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        clipPath: revealed ? 'inset(0% 0% 0% 0%)' : hiddenClip,
        opacity: revealed ? 1 : 0.65,
      }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
