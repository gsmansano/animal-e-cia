import { ClinicInfo } from '@/types';

export const CLINIC_INFO: ClinicInfo = {
  name: "Animal & Cia",
  siteUrl: "https://animalecia.vet.br",
  whatsapp: {
    number: "+5577998680996",
    display: "(77) 9 9868-0996",
    link: "https://wa.me/5577998680996",
  },
  address: {
    street: "R. Euclides da Cunha 92",
    neighborhood: "Centro",
    city: "Brumado",
    state: "Bahia",
    stateCode: "BA",
    country: "BR",
    cep: "46100-149",
    full: "R. Euclides da Cunha 92, Centro, Brumado, Bahia. CEP: 46100-149",
    googleMapsRouteLink: "https://maps.google.com/?daddr=R.+Euclides+da+Cunha+92,+Centro,+Brumado,+Bahia",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d483.48180580202455!2d-41.666202845863346!3d-14.203299639507437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7444be163bea573%3A0xb1b466cb15fe29e9!2sAnimal%20%26%20Cia%20-%20Centro%20Veterin%C3%A1rio!5e0!3m2!1sen!2sbr!4v1787424437060!5m2!1sen!2sbr",
    coordinates: {
      latitude: -14.203029493955436,
      longitude: -41.6659444110436,
    },
  },
  social: {
    instagram: {
      handle: "@animalecia.vet",
      link: "https://instagram.com/animalecia.vet",
    },
    tiktok: {
      handle: "@animalecia.vet",
      link: "https://www.tiktok.com/@animalecia.vet",
    },
  },
  hours: [
    {
      label: "Seg a Sex",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      periods: [
        { opens: "08:00", closes: "12:00" },
        { opens: "14:00", closes: "18:00" },
      ],
    },
    {
      label: "Sábado",
      days: ["Saturday"],
      periods: [{ opens: "08:00", closes: "12:00" }],
    },
  ],
};
