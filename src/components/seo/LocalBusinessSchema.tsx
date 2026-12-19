import { CLINIC_INFO } from '@/constants/clinic-info';
import { CONTENT } from '@/constants/content';
import { IMAGES } from '@/constants/images';
import { SEO } from '@/constants/seo';

const absoluteUrl = (path: string) => new URL(path, CLINIC_INFO.siteUrl).toString();

export function LocalBusinessSchema() {
  const { address, social, hours } = CLINIC_INFO;
  const siteUrl = absoluteUrl('/');
  const clinicId = `${siteUrl}#clinic`;

  const clinic = {
    "@type": "VeterinaryCare",
    "@id": clinicId,
    "name": CLINIC_INFO.name,
    "description": SEO.description,
    "url": siteUrl,
    "logo": absoluteUrl(IMAGES.logoMobile.src),
    "image": [absoluteUrl(IMAGES.hero.src), absoluteUrl(IMAGES.locationFacade.src)],
    "telephone": CLINIC_INFO.whatsapp.number,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": address.street,
      "addressLocality": address.city,
      "addressRegion": address.stateCode,
      "postalCode": address.cep,
      "addressCountry": address.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": address.coordinates.latitude,
      "longitude": address.coordinates.longitude
    },
    "hasMap": address.googleMapsRouteLink,
    "areaServed": {
      "@type": "City",
      "name": address.city
    },
    "sameAs": Object.values(social).map((profile) => profile.link),
    "openingHoursSpecification": hours.flatMap(({ days, periods }) =>
      periods.map(({ opens, closes }) => ({
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": days,
        "opens": opens,
        "closes": closes
      }))
    ),
    "employee": CONTENT.about.team.map((member) => ({
      "@type": "Person",
      "name": member.name,
      "jobTitle": member.role
    })),
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": CONTENT.services.sectionTitle,
      "itemListElement": CONTENT.services.items.map((service) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.title,
          "description": service.description
        }
      }))
    }
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    "name": CLINIC_INFO.name,
    "url": siteUrl,
    "inLanguage": "pt-BR",
    "publisher": { "@id": clinicId }
  };

  const faq = {
    "@type": "FAQPage",
    "@id": `${siteUrl}#faq`,
    "mainEntity": CONTENT.faq.items.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [clinic, website, faq]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
