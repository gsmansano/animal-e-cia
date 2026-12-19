'use client';

import type { ReactNode } from 'react';
import { MotionConfig, motion, type Easing } from 'framer-motion';

type RevealTag = 'div' | 'h1' | 'h2' | 'p';
type RevealFrom = 'up' | 'left' | 'right' | 'zoom';

interface RevealProps {
  children: ReactNode;
  as?: RevealTag;
  from?: RevealFrom;
  distance?: number;
  delay?: number;
  duration?: number;
  ease?: Easing;
  onMount?: boolean;
  margin?: `${number}px`;
  className?: string;
}

const MOTION_TAGS = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  p: motion.p,
} as const;

function hiddenState(from: RevealFrom, distance: number) {
  switch (from) {
    case 'up':
      return { opacity: 0, y: distance };
    case 'left':
      return { opacity: 0, x: -distance };
    case 'right':
      return { opacity: 0, x: distance };
    case 'zoom':
      return { opacity: 0, scale: 0.95 };
  }
}

export function Reveal({
  children,
  as = 'div',
  from = 'up',
  distance = 20,
  delay = 0,
  duration = 0.6,
  ease,
  onMount = false,
  margin = '-100px',
  className,
}: RevealProps) {
  const Tag = MOTION_TAGS[as];
  const visible = { opacity: 1, x: 0, y: 0, scale: 1 };
  const trigger = onMount
    ? { animate: visible }
    : { whileInView: visible, viewport: { once: true, margin } };

  return (
    <MotionConfig reducedMotion="user">
      <Tag
        className={className}
        initial={hiddenState(from, distance)}
        transition={{ duration, delay, ease }}
        {...trigger}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
}
