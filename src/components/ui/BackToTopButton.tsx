'use client';

import { CONTENT } from '@/constants/content';
import { SECTION } from '@/design-system/classes';
import { ChevronUpIcon } from '@/components/icons';

export function BackToTopButton() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleScrollToTop}
      className={SECTION.footer.backToTop}
      aria-label={CONTENT.footer.backToTop.label}
    >
      <span className="hidden md:inline">{CONTENT.footer.backToTop.label}</span>
      <span className="inline md:hidden text-xs">{CONTENT.footer.backToTop.shortLabel}</span>
      <div className="bg-white/20 group-hover:bg-white/40 p-2 rounded-full transition-colors">
        <ChevronUpIcon className="w-4 h-4" />
      </div>
    </button>
  );
}
