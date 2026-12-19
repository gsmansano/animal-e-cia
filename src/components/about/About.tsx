import { Reveal } from "@/components/ui/Reveal";
import { CONTENT } from "@/constants/content";
import { GLOBAL, SECTION } from "@/design-system/classes";

export function About() {
  return (
    <section id="sobre" className={SECTION.about.wrapper}>
      <div className="text-center max-w-2xl mx-auto mb-16 px-6">
        <Reveal as="h2" className={`${GLOBAL.sectionTitle} mb-4`}>
          {CONTENT.about.sectionTitle}
        </Reveal>
      </div>

      <div className="space-y-24">
        {CONTENT.about.team.map((member, index) => (
          <div key={member.name} className={`${GLOBAL.container} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16`}>
            <Reveal from={index % 2 === 0 ? 'left' : 'right'} distance={30} className="relative">
              <div className={`${SECTION.about.imageOffsetBackground} absolute inset-0 transform translate-x-4 translate-y-4`} />
              <img 
                src="/images/about-1.webp" 
                alt={member.name} 
                className={`${SECTION.about.image} w-full aspect-[4/5] object-cover object-[center_25%] relative z-10 max-h-[60vh] 2xl:max-h-none`} 
                width="800"
                height="1000"
                loading="lazy" 
                decoding="async" 
              />
            </Reveal>
            
            <Reveal from={index % 2 === 0 ? 'right' : 'left'} distance={30} delay={0.2} className="space-y-6">
              <div>
                <h3 className={SECTION.about.name}>{member.name}</h3>
                <p className={SECTION.about.role}>{member.role}</p>
              </div>
              
              <div className="space-y-4">
                {member.bio.map((paragraph, pIndex) => (
                  <p key={pIndex} className={SECTION.about.bioText}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
