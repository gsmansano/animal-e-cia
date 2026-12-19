export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface OpeningPeriod {
  opens: string;
  closes: string;
}

export interface OpeningHours {
  label: string;
  days: DayOfWeek[];
  periods: OpeningPeriod[];
}

export interface ClinicInfo {
  name: string;
  siteUrl: string;
  whatsapp: {
    number: string;
    display: string;
    link: string;
  };
  address: {
    street: string;
    neighborhood: string;
    city: string;
    state: string;
    stateCode: string;
    country: string;
    cep: string;
    full: string;
    googleMapsRouteLink: string;
    mapEmbedUrl: string;
    coordinates: {
      latitude: number;
      longitude: number;
    };
  };
  social: {
    instagram: {
      handle: string;
      link: string;
    };
    tiktok: {
      handle: string;
      link: string;
    };
  };
  hours: OpeningHours[];
}

export interface ImageVariant {
  src: string;
  width: number;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  variants?: ImageVariant[];
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  image: ImageAsset;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string[];
  image: ImageAsset;
}

export interface ContentDictionary {
  header: {
    navLinks: NavLink[];
    cta: string;
    menuAriaLabel: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  services: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: ServiceItem[];
  };
  about: {
    sectionTitle: string;
    team: TeamMember[];
  };
  location: {
    sectionTitle: string;
    sectionSubtitle: string;
    addressLabel: string;
    hoursLabel: string;
    routeButton: string;
    routeAriaLabel: string;
    mapTitle: string;
    directions: {
      title: string;
      text: string[];
    };
  };
  faq: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: FaqItem[];
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    buttonText: string;
    phoneAriaLabel: string;
    qrHelper: string;
  };
  social: {
    followAriaPrefix: string;
  };
  whatsapp: {
    channelName: string;
    prefilledMessage: string;
  };
  footer: {
    copyright: string;
    backToTop: {
      label: string;
      shortLabel: string;
    };
  };
}

export interface SeoMetadata {
  title: string;
  titleTemplate: string;
  description: string;
  themeColor: string;
  openGraph: {
    title: string;
    description: string;
    locale: string;
  };
}
