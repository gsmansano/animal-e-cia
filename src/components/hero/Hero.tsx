import { CONTENT } from '@/constants/content';
import { IMAGES } from '@/constants/images';
import { GLOBAL, SECTION } from '@/design-system/classes';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { StaticImage } from '@/components/ui/StaticImage';

export function Hero() {
  return (
    <section className={`${SECTION.hero.wrapper} relative overflow-hidden`}>
      <div className={`${GLOBAL.container} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
        <div className="flex flex-col items-start">
          <h1 className={`${SECTION.hero.h1} mb-6 motion-safe:animate-rise`}>
            {CONTENT.hero.title}
          </h1>
          <p className={`${GLOBAL.sectionLead} mb-8 max-w-lg motion-safe:animate-rise [animation-delay:200ms]`}>
            {CONTENT.hero.subtitle}
          </p>
          <div className="motion-safe:animate-rise [animation-delay:400ms]">
            <WhatsAppButton label={CONTENT.hero.cta} />
          </div>
        </div>

        <div className="motion-safe:animate-settle w-full aspect-[4/3] lg:aspect-square flex items-center justify-center max-h-[60vh] 2xl:max-h-none">
          <StaticImage image={IMAGES.hero}
            sizes="(min-width: 1024px) 600px, calc(100vw - 48px)"
            className={`${SECTION.hero.image} w-full h-full object-cover object-[center_20%]`}
            loading="eager" 
            fetchPriority="high" 
          />
        </div>
      </div>
    </section>
  );
}
