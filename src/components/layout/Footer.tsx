"use client";

import { CLINIC_INFO } from '@/constants/clinic-info';
import { CONTENT } from '@/constants/content';
import { SECTION } from '@/design-system/classes';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { ChevronUpIcon } from '@/components/icons';

export function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={SECTION.footer.wrapper}>
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-3 gap-y-4 items-center md:grid-cols-[1fr_auto_auto_1fr] md:gap-x-8">
        <div className="flex justify-start">
          <div className="bg-white p-2 rounded-xl shadow-sm inline-block">
            <img
              src="/images/logo-mobile.webp"
              alt="Animal & Cia Logo"
              className="h-10 md:h-12 w-auto"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <SocialLinks
          className="flex items-center justify-center gap-4"
          linkClassName={SECTION.footer.link}
          iconClassName="w-5 h-5"
        />

        <div className={`${SECTION.footer.copyright} order-last col-span-3 border-t border-white/20 pt-4 mt-2 md:order-none md:col-span-1 md:border-0 md:pt-0 md:mt-0`}>
          <p>&copy; {new Date().getFullYear()} {CLINIC_INFO.name}. {CONTENT.footer.copyright}</p>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-2 text-sm font-bold text-white hover:text-white/80 transition-colors group"
            aria-label="Voltar ao topo"
          >
            <span className="hidden md:inline">Voltar ao topo</span>
            <span className="inline md:hidden text-xs">Topo</span>
            <div className="bg-white/20 group-hover:bg-white/40 p-2 rounded-full transition-colors">
              <ChevronUpIcon className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
