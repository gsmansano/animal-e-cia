import { CLINIC_INFO } from '@/constants/clinic-info';
import { CONTENT } from '@/constants/content';
import { IMAGES } from '@/constants/images';
import { GLOBAL, SECTION } from '@/design-system/classes';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { BackToTopButton } from '@/components/ui/BackToTopButton';
import { StaticImage } from '@/components/ui/StaticImage';

export function Footer() {
  return (
    <footer className={SECTION.footer.wrapper}>
      <div className={`${GLOBAL.container} w-full grid grid-cols-3 gap-y-4 items-center md:grid-cols-[1fr_auto_auto_1fr] md:gap-x-8`}>
        <div className="flex justify-start">
          <div className="bg-white p-2 rounded-xl shadow-sm inline-block">
            <StaticImage image={IMAGES.logoMobile}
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
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
