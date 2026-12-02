import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { cn } from '@/utils/cn';

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function RevealWord({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

/**
 * Scroll-driven word opacity reveal adapted from 21st.dev Scroll Progress Text.
 */
export function ScrollRevealText({ text, className }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.45'],
  });

  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <p className={cn(className)}>{text}</p>;
  }

  return (
    <p ref={containerRef} className={cn('flex flex-wrap', className)}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <RevealWord
            key={`${index}-${word}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
