import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Principle 05: Reveal with Masks
 * Clean clip-path mask reveal for headlines, editorial media, and section transitions.
 */
export function MaskReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Principle 06: Stage the Focus
 * Sequential staggered entrance so the eye follows hierarchy instead of everything moving at once.
 */
export function StageGroup({
  children,
  className = '',
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StageItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Principle 03: Crossfade Icons with Blur
 * Controlled crossfade with subtle blur when switching icon states (Copy/Check, Menu/Close, Expand/Collapse).
 */
export function CrossfadeIcon({
  activeKey,
  keyA,
  keyB,
  iconA,
  iconB,
}: {
  activeKey: string;
  keyA: string;
  keyB: string;
  iconA: ReactNode;
  iconB: ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <span className="relative inline-flex h-4 w-4 items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeKey}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, filter: 'blur(3px)', scale: 0.85 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, filter: 'blur(0px)', scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, filter: 'blur(3px)', scale: 0.85 }}
          transition={{ duration: 0.14, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center"
        >
          {activeKey === keyA ? iconA : activeKey === keyB ? iconB : iconA}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Principle 02: Expand the Same Element
 * Inline expansion preserving the parent element's identity without jarring modal jumps.
 */
export function ExpandablePanel({
  isOpen,
  children,
  className = '',
}: {
  isOpen: boolean;
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Principle 18: Fade Overlaps as a Group
 * Coordinates overlapping visual layers as one unified opacity/transform group.
 */
export function FadeOverlapGroup({
  children,
  className = '',
  delay = 0.15,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.52, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

