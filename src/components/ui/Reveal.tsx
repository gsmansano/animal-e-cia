import type { CSSProperties, ReactNode } from 'react';

type RevealTag = 'div' | 'h2' | 'p';
type RevealFrom = 'up' | 'left' | 'right';

interface RevealProps {
  children: ReactNode;
  as?: RevealTag;
  from?: RevealFrom;
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

function hiddenTransform(from: RevealFrom, distance: number): string {
  switch (from) {
    case 'up':
      return `translateY(${distance}px)`;
    case 'left':
      return `translateX(-${distance}px)`;
    case 'right':
      return `translateX(${distance}px)`;
  }
}

export function Reveal({
  children,
  as: Tag = 'div',
  from = 'up',
  distance = 20,
  delay = 0,
  duration = 0.6,
  className,
}: RevealProps) {
  const style = {
    '--reveal-from': hiddenTransform(from, distance),
    '--reveal-delay': `${delay}s`,
    '--reveal-duration': `${duration}s`,
  } as CSSProperties;

  return (
    <Tag data-reveal="" className={className} style={style}>
      {children}
    </Tag>
  );
}
