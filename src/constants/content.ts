import { ContentDictionary } from '@/types';
import { IMAGES } from '@/constants/images';

export const CONTENT: ContentDictionary = {
  header: {
    navLinks: [
      { label: 'Serviços', href: '#servicos' },
      { label: 'Sobre', href: '#sobre' },
      { label: 'Localização', href: '#localizacao' },
      { label: 'Dúvidas', href: '#duvidas' },
      { label: 'Contato', href: '#contato' },
    ],
    cta: "Fale com a gente!",
    ctaAriaLabel: "Fale com a gente no WhatsApp",
    menuAriaLabel: "Abrir menu",
  },
  hero: {
    title: "Clínica Veterinária em Brumado: Animal & Cia, o\u00A0Cuidado que seu Pet Merece",
    subtitle: "No Centro Veterinário Animal & Cia em Brumado, oferecemos estrutura completa, profissionais qualificados e muito amor para cuidar da saúde do seu melhor amigo.",
    cta: "Como podemos ajudar?",
    ctaAriaLabel: "Fale com a gente no WhatsApp",
  },
  services: {
    sectionTitle: "Nossos Serviços",
    sectionSubtitle: "Diagnóstico, tratamento e acompanhamento no mesmo lugar, aqui no Centro de Brumado.",
    items: [
      {
        title: "Consultas Veterinárias",
        description: "Atendimento clínico geral com foco no carinho, prevenção e diagnóstico preciso para todas as fases da vida do seu pet.",
        image: IMAGES.services.consultations
      },
      {
        title: "Vacinação para Cães e Gatos",
        description: "Imunização completa e segura com vacinas importadas de alta qualidade para proteger contra as principais doenças.",
        image: IMAGES.services.vaccines
      },
      {
        title: "Cirurgias Veterinárias",
        description: "Centro cirúrgico totalmente equipado para procedimentos gerais e de alta complexidade com total segurança.",
        image: IMAGES.services.surgery
      },
      {
        title: "Raio-X Digital",
        description: "Diagnóstico por imagem digital rápido e de alta precisão realizado diretamente na estrutura da clínica.",
        image: IMAGES.services.xray
      },
      {
        title: "Ultrassonografia Veterinária",
        description: "Exames de imagem avançados para avaliações detalhadas de órgãos e tecidos internos.",
        image: IMAGES.services.ultrasound
      },
      {
        title: "Eletrocardiograma (ECG)",
        description: "Avaliação cardiológica completa e segura, essencial para check-ups e liberação cirúrgica.",
        image: IMAGES.services.ecg
      },
      {
        title: "Exames de Sangue e Laboratório",
        description: "Laboratório próprio para resultados rápidos de hemogramas e análises bioquímicas.",
        image: IMAGES.services.bloodTests
      },
      {
        title: "Internamento Veterinário",
        description: "Estrutura monitorada e confortável para a recuperação do seu animal sob cuidados veterinários contínuos.",
        image: IMAGES.services.hospitalization
      },
      {
        title: "Atendimento a Animais Exóticos",
        description: "Atendimento apropriado para animais não convencionais e exóticos. Todos os pets são bem-vindos.",
        image: IMAGES.services.exotics
      }
    ]
  },
  about: {
    sectionTitle: "Quem Cuida do Seu Pet",
    team: [
      {
        name: "Dra. Ariadna Mansano (Lila)",
        role: "Médica Veterinária e Fundadora",
        bio: [
          "Mais conhecida por todos carinhosamente como Dra. Lila, Ariadna tem uma história que se entrelaça com a de Brumado. Com mais de 30 anos de carreira, ela foi a grande pioneira da medicina veterinária na região.",
          "Fundadora da Animal & Cia, por muito tempo o único centro de referência da cidade, Dra. Lila possui diversas especializações em cirurgias e exames de diagnóstico, garantindo a excelência técnica que seu pet precisa.",
          "Tendo acompanhado o crescimento de Brumado desde a juventude, ela construiu não apenas uma clínica, mas um legado de confiança. Hoje, ela alia suas três décadas de experiência clínica a um amor incondicional por cada paciente."
        ],
        image: IMAGES.team.founder
      }
    ]
  },
  location: {
    sectionTitle: "Onde Estamos em Brumado",
    sectionSubtitle: "Venha nos visitar no Centro de Brumado! Nossa clínica tem fácil acesso e estrutura completa para receber você e seu pet.",
    addressLabel: "Endereço",
    hoursLabel: "Horário de Funcionamento",
    routeButton: "Traçar Rota",
    routeAriaLabel: "Traçar rota no Google Maps",
    mapTitle: "Mapa de Localização da Clínica",
    directions: {
      title: "Como chegar",
      text: [
        "Estamos localizados bem no coração de Brumado, com fácil acesso para você e seu pet.",
        "Para chegar, basta descer a rua aos fundos da Igreja Matriz, seguindo em direção à Praça da Prefeitura e à Praça do Cemitério.",
        "Utilize o botão abaixo para traçar a rota exata no seu GPS!"
      ]
    },
  },
  faq: {
    sectionTitle: "Perguntas Frequentes",
    sectionSubtitle: "Tire suas dúvidas sobre o atendimento na Animal & Cia. Não encontrou o que procurava? Fale com a gente pelo WhatsApp!",
    items: [
      {
        question: "Preciso agendar a consulta?",
        answer: "Atendemos com e sem agendamento, mas recomendamos agendar com antecedência pelo WhatsApp. Assim garantimos o melhor horário para você e seu pet."
      },
      {
        question: "Quais formas de pagamento vocês aceitam?",
        answer: "Aceitamos Pix, dinheiro e cartões de débito e crédito."
      },
      {
        question: "Quanto tempo demora o resultado do exame de sangue?",
        answer: "Temos laboratório próprio na clínica. Os exames de sangue básicos ficam prontos no mesmo dia, muitas vezes em poucos minutos."
      },
      {
        question: "Vocês fazem castração e outras cirurgias?",
        answer: "Sim! Fazemos castração de cães e gatos e outras cirurgias, como remoção de tumores, amputações e desobstruções. Antes de qualquer cirurgia, o pet passa por uma consulta e, quando necessário, por exames pré-operatórios."
      },
      {
        question: "Vocês atendem animais exóticos?",
        answer: "Sim, atendemos coelhos, aves e tartarugas, além de cães e gatos. Para outras espécies, fale com a gente antes de vir."
      },
      {
        question: "Vocês têm farmácia ou pet shop?",
        answer: "Temos uma pequena farmácia e pet shop com medicamentos, suplementos, petiscos, roupas cirúrgicas e colares elizabetanos. E vem mais por aí! Não trabalhamos com ração, banho e tosa ou atendimento domiciliar."
      },
      {
        question: "Tem onde estacionar?",
        answer: "Sim. A clínica fica no Centro de Brumado, é fácil de encontrar e tem estacionamento público em frente."
      }
    ]
  },
  contact: {
    sectionTitle: "Fale com a gente!",
    sectionSubtitle: "Tem alguma dúvida ou precisa agendar uma consulta? Nossa equipe está pronta para atender você e o seu pet com todo o carinho.",
    buttonText: "Tirar Dúvidas",
    buttonAriaLabel: "Chame no WhatsApp",
    phoneAriaLabel: "Ligar para a Animal & Cia",
    qrHelper: "Escaneie para falar conosco",
  },
  social: {
    followAriaPrefix: "Siga-nos no",
  },
  whatsapp: {
    prefilledMessage: "Olá! Vim pelo site e gostaria de mais informações.",
  },
  footer: {
    copyright: "Todos os direitos reservados.",
    backToTop: {
      label: "Voltar ao topo",
      shortLabel: "Topo",
    },
  }
};
