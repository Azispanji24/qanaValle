import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

const FINE_POINTER_QUERY = '(pointer: fine) and (hover: hover)';

/**
 * Editorial poster custom cursor reticle (desktop fine pointer only).
 * Expands with contextual label on elements carrying [data-cursor] or links/buttons.
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(FINE_POINTER_QUERY).matches;
  });
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointerHover, setIsPointerHover] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 520, damping: 38, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia(FINE_POINTER_QUERY);
    const onChange = (evt: MediaQueryListEvent) => setHasFinePointer(evt.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const enabled = hasFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      if (labelled?.dataset.cursor) {
        setCursorLabel(labelled.dataset.cursor);
        setIsPointerHover(true);
        return;
      }

      const clickable = target?.closest('a, button, [role="tab"], input, select, textarea');
      setCursorLabel(null);
      setIsPointerHover(Boolean(clickable));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.16 }}
    >
      {cursorLabel ? (
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.75, opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="-translate-x-1/2 -translate-y-1/2 border-2 border-[#111111] bg-[#F5E900] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#111111] uppercase shadow-[3px_3px_0_#111111]"
        >
          {cursorLabel}
        </motion.div>
      ) : (
        <motion.div
          animate={{
            width: isPointerHover ? 26 : 12,
            height: isPointerHover ? 26 : 12,
            backgroundColor: isPointerHover ? 'rgba(245, 233, 0, 0.28)' : '#F5E900',
          }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#111111]"
        />
      )}
    </motion.div>
  );
}
