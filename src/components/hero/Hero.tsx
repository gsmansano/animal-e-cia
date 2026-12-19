import { CONTENT } from '@/constants/content';
import { GLOBAL, SECTION } from '@/design-system/classes';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { Reveal } from '@/components/ui/Reveal';

export function Hero() {
  return (
    <section className={`${SECTION.hero.wrapper} relative overflow-hidden`}>
      <div className={`${GLOBAL.container} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
        <div className="flex flex-col items-start">
          <Reveal as="h1" onMount ease="easeOut" className={`${SECTION.hero.h1} mb-6`}>
            {CONTENT.hero.title}
          </Reveal>
          <Reveal as="p" onMount ease="easeOut" delay={0.2} className={`${GLOBAL.sectionLead} mb-8 max-w-lg`}>
            {CONTENT.hero.subtitle}
          </Reveal>
          <Reveal onMount ease="easeOut" delay={0.4}>
            <WhatsAppButton label={CONTENT.hero.cta} ariaLabel="Fale com a gente no WhatsApp" />
          </Reveal>
        </div>

        <Reveal from="zoom" onMount duration={0.8} delay={0.3} ease="easeOut" className="w-full aspect-[4/3] lg:aspect-square flex items-center justify-center max-h-[60vh] 2xl:max-h-none">
          <img 
            src="/images/hero-1.webp" 
            alt="Centro Veterinário Animal & Cia" 
            className={`${SECTION.hero.imagePlaceholder} w-full h-full object-cover object-[center_20%]`} 
            width="1200"
            height="1200"
            loading="eager" 
            fetchPriority="high" 
          />
        </Reveal>
      </div>
    </section>
  );
}
