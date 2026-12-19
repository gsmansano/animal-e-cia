'use client';

import { useState } from 'react';
import Link from 'next/link';

import { CONTENT } from '@/constants/content';
import { GLOBAL, SECTION } from '@/design-system/classes';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { CloseIcon, MenuIcon } from '@/components/icons';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-green-light shadow-md py-3 fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className={`${GLOBAL.container} flex items-center justify-between w-full relative`}>
        
        <Link href="/" className={SECTION.header.logo}>
          <img 
            src="/images/logo-desktop.webp" 
            alt="Animal & Cia Logo" 
            className="hidden md:block w-auto h-20" 
            width="2513"
            height="754"
            loading="eager" 
            fetchPriority="high" 
          />
          <img 
            src="/images/logo-mobile.webp" 
            alt="Animal & Cia Logo Mobile" 
            className="block md:hidden w-auto h-16" 
            width="1308"
            height="956"
            loading="eager" 
            fetchPriority="high" 
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6 bg-white px-6 py-2 rounded-full shadow-sm">
          {CONTENT.header.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={SECTION.header.navLink}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className={`${SECTION.header.mobileMenuBtn} md:hidden absolute left-1/2 -translate-x-1/2`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Abrir menu"
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>

        <WhatsAppButton
          label={CONTENT.header.cta}
          ariaLabel="Fale com a gente no WhatsApp"
          className="border-2 border-white shadow-md"
          labelClassName="hidden md:inline"
        />
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-menu" className={`${SECTION.header.navMobileDrawer} absolute top-[110%] left-1/2 -translate-x-1/2 w-64 md:hidden`}>
          <nav className="flex flex-col p-4 gap-2">
            {CONTENT.header.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-green-dark font-medium py-3 text-center rounded-xl hover:bg-green-light/10 transition-colors"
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
