import { ImageAsset } from '@/types';

export const IMAGES = {
  logoDesktop: { src: '/images/logo-desktop.webp', alt: 'Animal & Cia Centro Veterinário', width: 534, height: 160 },
  logoMobile: { src: '/images/logo-mobile.webp', alt: 'Animal & Cia Centro Veterinário', width: 256, height: 173 },
  socialShare: { src: '/images/og-image.jpg', alt: 'Animal & Cia Centro Veterinário em Brumado - BA', width: 1200, height: 630 },
  hero: { src: '/images/hero-1.webp', alt: 'Centro Veterinário Animal & Cia', width: 1000, height: 1000 },
  locationFacade: { src: '/images/location-1.webp', alt: 'Fachada da clínica', width: 1200, height: 628 },
  locationReception: { src: '/images/location-2.webp', alt: 'Recepção da clínica', width: 787, height: 674 },
  whatsappQrCode: { src: '/images/qrcode.png', alt: 'WhatsApp QR Code', width: 450, height: 450 },
  team: {
    founder: { src: '/images/about-1.webp', alt: 'Dra. Ariadna Mansano (Lila)', width: 1000, height: 1000 },
  },
  services: {
    consultations: { src: '/images/service-1.webp', alt: 'Consultas', width: 1200, height: 628 },
    vaccines: { src: '/images/service-2.webp', alt: 'Vacinas', width: 1200, height: 628 },
    surgery: { src: '/images/service-3.webp', alt: 'Cirurgias', width: 1200, height: 628 },
    xray: { src: '/images/service-4.webp', alt: 'Raio-X', width: 1200, height: 628 },
    ultrasound: { src: '/images/service-5.webp', alt: 'Ultrassonografia', width: 1200, height: 628 },
    ecg: { src: '/images/service-6.webp', alt: 'ECG', width: 1200, height: 628 },
    bloodTests: { src: '/images/service-7.webp', alt: 'Exames de Sangue', width: 1200, height: 628 },
    hospitalization: { src: '/images/service-8.webp', alt: 'Internamento', width: 1200, height: 628 },
    exotics: { src: '/images/service-9.webp', alt: 'Animais Exóticos', width: 1200, height: 628 },
  },
} satisfies Record<string, ImageAsset | Record<string, ImageAsset>>;
