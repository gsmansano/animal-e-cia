import { Reveal } from "@/components/ui/Reveal";
import { CONTENT } from "@/constants/content";
import { CLINIC_INFO } from "@/constants/clinic-info";
import { IMAGES } from "@/constants/images";
import { SECTION, GLOBAL } from "@/design-system/classes";
import { MapPinIcon } from "@/components/icons";
import { StaticImage } from "@/components/ui/StaticImage";

export function Location() {
  return (
    <section id="localizacao" className={SECTION.location.wrapper}>
      <div className={`${GLOBAL.container} grid grid-cols-1 lg:grid-cols-2 gap-12 items-start`}>
        <Reveal from="left" distance={30} className="flex flex-col space-y-6">
          <h2 className={GLOBAL.sectionTitle}>
            {CONTENT.location.sectionTitle}
          </h2>
          <p className={GLOBAL.sectionLead}>
            {CONTENT.location.sectionSubtitle}
          </p>

          <div className="space-y-2 mt-4">
            <p className="font-bold text-green-dark">{CONTENT.location.addressLabel}:</p>
            <p className="text-slate-600">{CLINIC_INFO.address.full}</p>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-green-dark">{CONTENT.location.hoursLabel}:</p>
            {CLINIC_INFO.hours.map((h, i) => (
              <p key={i} className="text-slate-600">
                <span className="font-bold">{h.label}:</span> {h.time}
              </p>
            ))}
          </div>

          <div className="space-y-2">
            <p className="font-bold text-green-dark">
              {CONTENT.location.directions.title}:
            </p>
            <div className="space-y-4">
              {CONTENT.location.directions.text.map((paragraph, index) => (
                <p key={index} className="text-slate-600">{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <a
              href={CLINIC_INFO.address.googleMapsRouteLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={CONTENT.location.routeAriaLabel}
              className={`${GLOBAL.secondaryButton} !inline-flex flex-row items-center justify-center gap-2 whitespace-nowrap`}
            >
              <MapPinIcon className="w-5 h-5" />
              <span>{CONTENT.location.routeButton}</span>
            </a>
          </div>
        </Reveal>

        <Reveal from="right" distance={30} delay={0.2} className="grid grid-cols-2 gap-4">
          <div className="col-span-2 aspect-video flex items-center justify-center">
            <StaticImage image={IMAGES.locationFacade} 
              className={`${SECTION.location.bentoItem} shadow-glow-light w-full h-full object-cover`}
              loading="lazy" 
              decoding="async" 
            />
          </div>
          <div className="col-span-1 aspect-square flex items-center justify-center">
            <StaticImage image={IMAGES.locationReception} 
              className={`${SECTION.location.bentoItem} shadow-glow-light w-full h-full object-cover`}
              loading="lazy" 
              decoding="async" 
            />
          </div>
          <div className="col-span-1 aspect-square flex items-center justify-center">
            <iframe
              title={CONTENT.location.mapTitle}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d483.48180580202455!2d-41.666202845863346!3d-14.203299639507437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7444be163bea573%3A0xb1b466cb15fe29e9!2sAnimal%20%26%20Cia%20-%20Centro%20Veterin%C3%A1rio!5e0!3m2!1sen!2sbr!4v1787424437060!5m2!1sen!2sbr"
              className={`${SECTION.location.bentoItem} shadow-glow-light w-full h-full`}
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
