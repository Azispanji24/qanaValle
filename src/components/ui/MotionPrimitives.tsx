import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { POSTER_EASE } from '@/utils/motion';

function useInViewOnce(prefersReducedMotion: boolean | null) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<boolean>(() => Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion || visible) return;
    const el = ref.current;
    if (!el) return;

    const revealIfNearViewport = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 220 && rect.bottom >= -120) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfNearViewport()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px 0px', threshold: 0 }
    );

    observer.observe(el);
    window.addEventListener('scroll', revealIfNearViewport, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealIfNearViewport);
    };
  }, [prefersReducedMotion, visible]);

  return { ref, visible: visible || Boolean(prefersReducedMotion) };
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Editorial GPU reveal wrapper resilient to fast scroll & hash anchor jumps.
 */
export function RevealBlock({
  children,
  className,
  delay = 0,
  y = 20,
}: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, visible } = useInViewOnce(prefersReducedMotion);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : y,
      }}
      transition={{ duration: 0.52, delay, ease: POSTER_EASE }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

interface KineticHeadlineProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

/**
 * Masked word-by-word poster reveal for display headlines.
 */
export function KineticHeadline({
  text,
  className,
  delay = 0,
  stagger = 0.055,
}: KineticHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, visible } = useInViewOnce(prefersReducedMotion);
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span ref={ref} className={cn('inline-flex flex-wrap gap-x-[0.22em]', className)}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-[0.04em]">
          <motion.span
            initial={false}
            animate={{
              y: visible ? '0%' : '105%',
              opacity: visible ? 1 : 0,
            }}
            transition={{
              duration: 0.5,
              delay: delay + idx * stagger,
              ease: POSTER_EASE,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
