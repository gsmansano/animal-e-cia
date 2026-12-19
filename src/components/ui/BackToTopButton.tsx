'use client';

import { CONTENT } from '@/constants/content';
import { ChevronUpIcon } from '@/components/icons';

export function BackToTopButton() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={handleScrollToTop}
      className="flex items-center gap-2 text-sm font-bold text-white hover:text-white/80 transition-colors group"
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
