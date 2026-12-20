import { CONTENT } from "@/constants/content";
import { GLOBAL, SECTION } from "@/design-system/classes";
import { Reveal } from "@/components/ui/Reveal";
import { ChevronDownIcon } from "@/components/icons";

export function Faq() {
  return (
    <section id="duvidas" className={`${GLOBAL.section} ${SECTION.faq.wrapper}`}>
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-10 px-6">
        <Reveal as="h2" className={`${GLOBAL.sectionTitle} ${GLOBAL.sectionTitleCentered} mb-4`}>
          {CONTENT.faq.sectionTitle}
        </Reveal>
        <Reveal as="p" delay={0.1} className={GLOBAL.sectionLead}>
          {CONTENT.faq.sectionSubtitle}
        </Reveal>
      </div>

      <Reveal className="relative z-10 max-w-3xl mx-auto px-6 flex flex-col gap-4">
        {CONTENT.faq.items.map((item) => (
          <details key={item.question} className={SECTION.faq.item}>
            <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 md:p-6 [&::-webkit-details-marker]:hidden">
              <h3 className={SECTION.faq.question}>{item.question}</h3>
              <ChevronDownIcon className="w-5 h-5 shrink-0 text-pink transition-transform group-open:rotate-180" />
            </summary>
            <p className={`${SECTION.faq.answer} px-5 pb-5 md:px-6 md:pb-6`}>{item.answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
