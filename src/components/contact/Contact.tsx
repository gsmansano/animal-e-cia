import { Reveal } from "@/components/ui/Reveal";
import { CLINIC_INFO } from "@/constants/clinic-info";
import { SECTION, GLOBAL } from "@/design-system/classes";
import { CONTENT } from "@/constants/content";
import { IMAGES } from "@/constants/images";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PhoneIcon } from "@/components/icons";
import { StaticImage } from "@/components/ui/StaticImage";

export function Contact() {
  return (
    <section id="contato" className={`${GLOBAL.section} ${SECTION.contact.wrapper}`}>
      <div className={GLOBAL.container}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <Reveal from="left" distance={30} className="space-y-6 text-center lg:text-left">
            <h2 className={`${GLOBAL.sectionTitle} ${GLOBAL.sectionTitleCentered} lg:after:mx-0`}>{CONTENT.contact.sectionTitle}</h2>
            <p className={GLOBAL.sectionLead}>
              {CONTENT.contact.sectionSubtitle}
            </p>

            <div className="pt-2">
              <p className="flex justify-center lg:justify-start mb-6">
                <a
                  href={`tel:${CLINIC_INFO.whatsapp.number}`}
                  aria-label={`${CONTENT.contact.phoneAriaLabel}: ${CLINIC_INFO.whatsapp.display}`}
                  className="inline-flex items-center gap-3 text-2xl font-bold text-slate-900 hover:text-green-dark transition-colors"
                >
                  <PhoneIcon className="w-6 h-6 text-green-dark" />
                  {CLINIC_INFO.whatsapp.display}
                </a>
              </p>
              <WhatsAppButton label={CONTENT.contact.buttonText} ariaLabel={CONTENT.contact.buttonAriaLabel} />
            </div>

            <SocialLinks
              className="pt-6 flex flex-row items-center justify-center lg:justify-start gap-8"
              linkClassName="text-slate-600 hover:text-green-dark transition-colors flex items-center gap-2"
              iconClassName="w-6 h-6"
              showHandle
            />
          </Reveal>

          <Reveal from="right" distance={30} delay={0.2} className="hidden lg:flex lg:justify-center">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center gap-4">
              <p className="font-heading font-bold text-green-dark text-center">{CONTENT.contact.qrHelper}</p>
              <StaticImage image={IMAGES.whatsappQrCode} 
                className="w-72 h-72 object-cover"
                loading="lazy" 
                decoding="async" 
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
