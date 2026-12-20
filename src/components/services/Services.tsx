import { Reveal } from "@/components/ui/Reveal";
import { CONTENT } from "@/constants/content";
import { GLOBAL, SECTION } from "@/design-system/classes";
import { StaticImage } from "@/components/ui/StaticImage";

export function Services() {
  return (
    <section id="servicos" className={`${GLOBAL.section} ${SECTION.services.wrapper}`}>
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-10 px-6">
        <Reveal as="h2" className={`${GLOBAL.sectionTitle} ${GLOBAL.sectionTitleCentered} mb-4`}>
          {CONTENT.services.sectionTitle}
        </Reveal>
        <Reveal as="p" delay={0.1} className={GLOBAL.sectionLead}>
          {CONTENT.services.sectionSubtitle}
        </Reveal>
      </div>

      <div className="relative z-10 flex flex-col gap-x-12 md:gap-x-16 gap-y-4 md:gap-y-6 max-w-5xl mx-auto px-6">
        {CONTENT.services.items.map((item, index) => {
          const shadowClass = index % 2 === 0 
            ? 'shadow-offset-dark' 
            : 'shadow-offset-light';

          return (
            <Reveal key={item.title} distance={30} duration={0.5} className={`group flex flex-col gap-4 md:gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <div className="flex-1 w-full flex items-center justify-center p-2 md:p-4">
                <div className={`${SECTION.services.imageFrame} ${shadowClass}`}>
                  <StaticImage image={item.image} sizes="(min-width: 768px) 470px, calc(100vw - 64px)" className={SECTION.services.image} loading="lazy" decoding="async" />
                </div>
              </div>
              <div className="flex-1 space-y-3 md:space-y-4">
                <h3 className={SECTION.services.title}>{item.title}</h3>
                <p className={SECTION.services.description}>{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
