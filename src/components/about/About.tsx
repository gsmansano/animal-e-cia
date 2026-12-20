import { Reveal } from "@/components/ui/Reveal";
import { CONTENT } from "@/constants/content";
import { GLOBAL, SECTION } from "@/design-system/classes";
import { StaticImage } from "@/components/ui/StaticImage";

export function About() {
  return (
    <section id="sobre" className={`${GLOBAL.section} ${SECTION.about.wrapper}`}>
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-10 px-6">
        <Reveal as="h2" className={`${GLOBAL.sectionTitle} ${GLOBAL.sectionTitleCentered} mb-4`}>
          {CONTENT.about.sectionTitle}
        </Reveal>
      </div>

      <div className="relative z-10 space-y-16">
        {CONTENT.about.team.map((member, index) => (
          <div key={member.name} className={`${GLOBAL.container} grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
            <Reveal from={index % 2 === 0 ? 'left' : 'right'} distance={30} className="pr-5 pb-5">
              <div className="relative">
                <div className={`${SECTION.about.imageOffsetBackground} absolute inset-0 translate-x-5 translate-y-5`} />
                <StaticImage image={member.image}
                  sizes="(min-width: 1024px) 600px, calc(100vw - 68px)"
                  className={`${SECTION.about.image} relative w-full aspect-[4/5] object-cover object-[center_25%] max-h-[60vh] 2xl:max-h-none`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </Reveal>
            
            <Reveal from={index % 2 === 0 ? 'right' : 'left'} distance={30} delay={0.2} className="space-y-6">
              <div>
                <h3 className={SECTION.about.name}>{member.name}</h3>
                <p className={SECTION.about.role}>{member.role}</p>
              </div>
              
              <div className="space-y-4">
                {member.bio.map((paragraph) => (
                  <p key={paragraph} className={SECTION.about.bioText}>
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
