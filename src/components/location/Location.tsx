import { Reveal } from "@/components/ui/Reveal";
import { CONTENT } from "@/constants/content";
import { CLINIC_INFO } from "@/constants/clinic-info";
import { IMAGES } from "@/constants/images";
import { formatPeriods } from "@/utils/opening-hours";
import { SECTION, GLOBAL } from "@/design-system/classes";
import { ClockIcon, MapPinIcon, NavigationIcon } from "@/components/icons";
import { StaticImage } from "@/components/ui/StaticImage";

export function Location() {
  return (
    <section id="localizacao" className={`${GLOBAL.section} ${SECTION.location.wrapper}`}>
      <div className={`${GLOBAL.container} grid grid-cols-1 lg:grid-cols-2 gap-12 items-start`}>
        <Reveal from="left" distance={30} className="flex flex-col space-y-6">
          <h2 className={GLOBAL.sectionTitle}>
            {CONTENT.location.sectionTitle}
          </h2>
          <p className={GLOBAL.sectionLead}>
            {CONTENT.location.sectionSubtitle}
          </p>

          <div className="flex flex-col gap-4 mt-2">
            <div className={SECTION.location.infoCard}>
              <span className={SECTION.location.infoIcon}><MapPinIcon className="w-5 h-5" /></span>
              <div>
                <h3 className={SECTION.location.infoTitle}>{CONTENT.location.addressLabel}</h3>
                <p className={SECTION.location.infoText}>{CLINIC_INFO.address.full}</p>
              </div>
            </div>

            <div className={SECTION.location.infoCard}>
              <span className={SECTION.location.infoIcon}><ClockIcon className="w-5 h-5" /></span>
              <div>
                <h3 className={SECTION.location.infoTitle}>{CONTENT.location.hoursLabel}</h3>
                {CLINIC_INFO.hours.map((h) => (
                  <p key={h.label} className={SECTION.location.infoText}>
                    <span className="font-bold">{h.label}:</span> {formatPeriods(h.periods)}
                  </p>
                ))}
              </div>
            </div>

            <div className={SECTION.location.infoCard}>
              <span className={SECTION.location.infoIcon}><NavigationIcon className="w-5 h-5" /></span>
              <div className="space-y-2">
                <h3 className={SECTION.location.infoTitle}>{CONTENT.location.directions.title}</h3>
                {CONTENT.location.directions.text.map((paragraph) => (
                  <p key={paragraph} className={SECTION.location.infoText}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2">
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
              src={CLINIC_INFO.address.mapEmbedUrl}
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
