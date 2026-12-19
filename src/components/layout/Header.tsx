'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

import { CONTENT } from '@/constants/content';
import { IMAGES } from '@/constants/images';
import { GLOBAL, SECTION } from '@/design-system/classes';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { CloseIcon, MenuIcon } from '@/components/icons';
import { StaticImage } from '@/components/ui/StaticImage';
import { useActiveSection } from '@/hooks/useActiveSection';

const SECTION_IDS = CONTENT.header.navLinks.map((link) => link.href.replace('#', ''));

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const close = () => setIsMobileMenuOpen(false);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => activeId !== null && href === `#${activeId}`;

  return (
    <header ref={headerRef} className="bg-green-light shadow-md py-3 fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className={`${GLOBAL.container} flex items-center justify-between w-full relative`}>
        
        <Link href="/" className={SECTION.header.logo}>
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={IMAGES.logoDesktop.src}
              width={IMAGES.logoDesktop.width}
              height={IMAGES.logoDesktop.height}
            />
            <StaticImage image={IMAGES.logoMobile} className="block w-auto h-16 md:h-20" loading="eager" />
          </picture>
        </Link>

        <nav className="hidden md:flex items-center gap-6 bg-white px-6 py-2 rounded-full shadow-sm">
          {CONTENT.header.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'true' : undefined}
              className={`${SECTION.header.navLink} ${isActive(link.href) ? SECTION.header.navLinkActive : SECTION.header.navLinkIdle}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className={`${SECTION.header.mobileMenuBtn} md:hidden absolute left-1/2 -translate-x-1/2`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={CONTENT.header.menuAriaLabel}
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>

        <WhatsAppButton
          label={CONTENT.header.cta}
          ariaLabel={CONTENT.header.ctaAriaLabel}
          className="border-2 border-white shadow-md"
          labelClassName="hidden md:inline"
        />
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className={`${SECTION.header.navMobileDrawer} absolute top-full mt-2 left-4 right-4 md:hidden motion-safe:animate-rise`}>
          <nav className="flex flex-col p-3 gap-1">
            {CONTENT.header.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                aria-current={isActive(link.href) ? 'true' : undefined}
                className={`${SECTION.header.mobileNavLink} ${isActive(link.href) ? SECTION.header.mobileNavLinkActive : SECTION.header.mobileNavLinkIdle}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
