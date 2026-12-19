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
            <Reveal key={item.title} distance={30} duration={0.5} margin="-50px" className={`flex flex-col gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <div className="flex-1 w-full flex items-center justify-center p-4">
                <StaticImage image={item.image} 
                  className={`${SECTION.services.cardImagePlaceholder} w-full h-auto ${shadowClass}`}
                  loading="lazy" 
                  decoding="async" 
                />
              </div>
              <div className="flex-1 space-y-4">
                <h3 className="font-heading text-2xl font-bold text-green-dark">{item.title}</h3>
                <p className="font-sans text-slate-600 text-lg leading-relaxed">{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
