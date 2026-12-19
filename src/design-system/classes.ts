export const GLOBAL = {
  container: "max-w-7xl mx-auto px-6 relative z-10",
  section: "py-12 md:py-16",
  sectionTitle: "font-heading text-3xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-green-dark after:block after:w-16 after:h-1 after:mt-4 after:rounded-full after:bg-pink",
  sectionTitleCentered: "after:mx-auto",
  sectionLead: "text-slate-600 text-lg xl:text-xl",
  primaryButton: "inline-flex items-center justify-center gap-2 whitespace-nowrap bg-pink text-white font-bold py-3 px-6 rounded-lg hover:bg-pink/90 transition-colors",
  secondaryButton: "inline-flex items-center justify-center gap-2 whitespace-nowrap bg-green-dark text-white font-bold py-3 px-6 rounded-lg hover:bg-green-dark/90 transition-colors",
  mainWrapper: "relative z-0 after:absolute after:inset-0 after:pointer-events-none after:z-0 after:bg-[url('/images/logo-background.png')] after:bg-[length:1000px_1000px] after:bg-repeat after:opacity-[0.25] after:mix-blend-multiply",
} as const;

export const SECTION = {
  header: {
    logo: "bg-white p-1.5 md:p-2 rounded-xl shadow-sm block",
    navLink: "font-bold transition-colors",
    navLinkIdle: "text-green-dark hover:text-pink",
    navLinkActive: "text-pink",
    mobileMenuBtn: "text-green-dark p-2 rounded-lg focus-visible:outline-2 focus-visible:outline-green-dark",
    navMobileDrawer: "bg-white border-2 border-green-light rounded-2xl shadow-xl",
    mobileNavLink: "block font-bold py-3 px-4 text-center rounded-xl transition-colors",
    mobileNavLinkIdle: "text-green-dark hover:bg-green-light/10",
    mobileNavLinkActive: "text-pink bg-pink/10",
  },
  
  hero: {
    wrapper: "pt-28 pb-12 md:pt-36 md:pb-16 bg-linear-to-b from-slate-50 via-slate-50 to-white",
    h1: "font-heading text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-green-dark leading-tight",
    image: "bg-green-light/20 rounded-3xl border-4 border-white shadow-hero lg:shadow-hero-lg overflow-hidden",
  },
  
  services: {
    wrapper: "bg-white",
    imageFrame: "w-full overflow-hidden rounded-2xl",
    image: "w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100",
    title: "font-heading text-2xl font-bold text-green-dark",
    description: "text-slate-600 text-lg leading-relaxed",
  },
  
  about: {
    wrapper: "bg-slate-50",
    imageOffsetBackground: "bg-pink/20 rounded-2xl",
    image: "bg-slate-100 rounded-2xl shadow-lg",
    name: "font-heading text-2xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-bold text-green-dark",
    role: "inline-block mt-3 rounded-full bg-white border border-pink/30 px-4 py-1 text-pink font-semibold text-sm md:text-base",
    bioText: "text-base xl:text-lg text-slate-600 leading-relaxed",
  },
  
  location: {
    wrapper: "bg-white",
    bentoItem: "bg-slate-200 rounded-2xl text-slate-500 font-medium",
    infoCard: "flex gap-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-5",
    infoIcon: "shrink-0 flex items-center justify-center w-11 h-11 rounded-full bg-green-light/15 text-green-dark",
    infoTitle: "font-heading text-lg font-bold text-green-dark mb-1",
    infoText: "text-slate-600 leading-relaxed",
  },

  faq: {
    wrapper: "bg-slate-50",
    item: "group bg-white rounded-2xl border border-slate-200 shadow-sm open:shadow-md transition-shadow",
    question: "font-heading text-lg xl:text-xl font-bold text-green-dark",
    answer: "text-slate-600 text-base xl:text-lg leading-relaxed",
  },

  contact: {
    wrapper: "bg-white",
  },

  footer: {
    wrapper: "bg-green-dark py-6",
    link: "text-white hover:text-green-light transition-colors",
    backToTop: "flex items-center gap-2 text-sm font-bold text-white hover:text-green-light transition-colors group",
    copyright: "text-center text-sm font-medium text-white",
  },
} as const;
