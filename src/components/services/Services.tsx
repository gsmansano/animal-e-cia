import { Reveal } from "@/components/ui/Reveal";
import { CONTENT } from "@/constants/content";
import { SECTION } from "@/design-system/classes";

export function Services() {
  return (
    <section id="servicos" className={SECTION.services.wrapper}>
      <div className="text-center max-w-2xl mx-auto mb-16 px-6">
        <Reveal as="h2" className={`${SECTION.services.h2} mb-4`}>
          {CONTENT.services.sectionTitle}
        </Reveal>
        <Reveal as="p" delay={0.1} className={SECTION.services.p}>
          {CONTENT.services.sectionSubtitle}
        </Reveal>
      </div>

      <div className="flex flex-col gap-x-12 md:gap-x-16 gap-y-4 md:gap-y-6 mt-12 max-w-5xl mx-auto px-6">
        {CONTENT.services.items.map((item, index) => {
          const shadowClass = index % 2 === 0 
            ? 'shadow-[-12px_12px_20px_-5px_#1A5A29]' 
            : 'shadow-[12px_12px_20px_-5px_#8CC63F]';

          return (
            <Reveal key={item.title} distance={30} duration={0.5} margin="-50px" className={`flex flex-col gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
              <div className="flex-1 w-full flex items-center justify-center p-4">
                <img 
                  src={`/images/service-${index + 1}.webp`} 
                  alt={item.title} 
                  className={`${SECTION.services.cardImagePlaceholder} w-full h-auto ${shadowClass}`} 
                  width="800"
                  height="600"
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
