import { ImageAsset } from '@/types';

export const IMAGES = {
  logoDesktop: { src: '/images/logo-desktop.webp', alt: 'Animal & Cia Centro Veterinário', width: 534, height: 160 },
  logoMobile: { src: '/images/logo-mobile.webp', alt: 'Animal & Cia Centro Veterinário', width: 256, height: 173 },
  socialShare: { src: '/images/og-image.jpg', alt: 'Animal & Cia Centro Veterinário em Brumado - BA', width: 1200, height: 630 },
  hero: { src: '/images/hero-1.webp', alt: 'Veterinária examinando um cachorro Yorkshire na Animal & Cia, em Brumado', width: 1000, height: 1000, variants: [{ src: '/images/hero-1-600.webp', width: 600 }] },
  locationFacade: { src: '/images/location-1.webp', alt: 'Fachada da clínica veterinária Animal & Cia na Rua Euclides da Cunha, Centro de Brumado', width: 1200, height: 628, variants: [{ src: '/images/location-1-600.webp', width: 600 }] },
  locationReception: { src: '/images/location-2.webp', alt: 'Recepção da clínica veterinária Animal & Cia', width: 787, height: 674 },
  whatsappQrCode: { src: '/images/qrcode.png', alt: 'QR Code para falar com a Animal & Cia pelo WhatsApp', width: 450, height: 450 },
  team: {
    founder: { src: '/images/about-1.webp', alt: 'Dra. Lila, veterinária e fundadora da Animal & Cia, abraçando um golden retriever', width: 1000, height: 1000, variants: [{ src: '/images/about-1-600.webp', width: 600 }] },
  },
  services: {
    consultations: { src: '/images/service-1.webp', alt: 'Veterinária em consulta clínica com um cachorro', width: 1200, height: 628, variants: [{ src: '/images/service-1-600.webp', width: 600 }] },
    vaccines: { src: '/images/service-2.webp', alt: 'Vacinação de cachorro na clínica veterinária Animal & Cia', width: 1200, height: 628, variants: [{ src: '/images/service-2-600.webp', width: 600 }] },
    surgery: { src: '/images/service-3.webp', alt: 'Equipe veterinária realizando cirurgia no centro cirúrgico', width: 1200, height: 628, variants: [{ src: '/images/service-3-600.webp', width: 600 }] },
    xray: { src: '/images/service-4.webp', alt: 'Cachorro posicionado para exame de raio-X veterinário', width: 1200, height: 628, variants: [{ src: '/images/service-4-600.webp', width: 600 }] },
    ultrasound: { src: '/images/service-5.webp', alt: 'Exame de ultrassonografia veterinária em andamento', width: 1200, height: 628, variants: [{ src: '/images/service-5-600.webp', width: 600 }] },
    ecg: { src: '/images/service-6.webp', alt: 'Cachorro fazendo eletrocardiograma na clínica', width: 1200, height: 628, variants: [{ src: '/images/service-6-600.webp', width: 600 }] },
    bloodTests: { src: '/images/service-7.webp', alt: 'Análise de amostra de sangue no laboratório da clínica', width: 1200, height: 628, variants: [{ src: '/images/service-7-600.webp', width: 600 }] },
    hospitalization: { src: '/images/service-8.webp', alt: 'Poodle em recuperação no internamento, recebendo soro', width: 1200, height: 628, variants: [{ src: '/images/service-8-600.webp', width: 600 }] },
    exotics: { src: '/images/service-9.webp', alt: 'Coelho branco em atendimento veterinário na Animal & Cia', width: 1200, height: 628, variants: [{ src: '/images/service-9-600.webp', width: 600 }] },
  },
} satisfies Record<string, ImageAsset | Record<string, ImageAsset>>;
