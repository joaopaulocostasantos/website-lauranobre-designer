import type { Dictionary } from "./types";

const es: Dictionary = {
  lang: "es",
  langLabel: "ES",

  nav: {
    services: "Servicios",
    portfolio: "Portafolio",
    about: "Sobre mí",
    faq: "FAQ",
    contact: "Contáctame",
  },

  hero: {
    headline: "Diseño que hace que tu marca\nse vea exactamente como es.",
    sub: "Posts para redes sociales, identidad visual y presentaciones que detienen el scroll — y permanecen en la memoria.",
    cta: "Trabajemos juntas",
    ctaSecondary: "Ver portafolio",
  },

  highlights: [
    { value: "+20", label: "marcas atendidas" },
    { value: "+2 años", label: "de experiencia" },
    { value: "Especialista", label: "en diseño de marcas y redes sociales" },
  ],

  services: {
    title: "Lo que hago",
    sub: "Elige el servicio que encaja con el momento de tu negocio.",
    items: [
      {
        title: "Diseño de Posts para Redes Sociales",
        description:
          "Contenido visual que dialoga, engancha y representa tu marca con coherencia en cada publicación.",
        ideal: "Ideal para quienes quieren una presencia digital fuerte sin preocuparse por los visuales.",
        icon: "ImageIcon",
      },
      {
        title: "Identidad Visual",
        description:
          "Logo, paleta, tipografía y todo lo que hace que tu marca sea reconocida a primera vista — y recordada después.",
        ideal: "Ideal para negocios que están naciendo o reposicionando su imagen en el mercado.",
        icon: "Palette",
      },
      {
        title: "Presentaciones",
        description:
          "Diapositivas que comunican con claridad, captan la atención y te dan confianza en cualquier reunión.",
        ideal: "Ideal para quien necesita vender una idea, cerrar un cliente o impresionar en cualquier pitch.",
        icon: "Presentation",
      },
    ],
  },

  portfolio: {
    title: "Portafolio",
    sub: "Una muestra de lo que se ha hecho — cada proyecto con su historia.",
    viewAll: "Ver proyecto completo",
    cta: "¿Quieres algo así para ti?",
    ctaButton: "Hablemos",
  },

  steps: {
    title: "Cómo funciona",
    sub: "Sin misterios. Del briefing al archivo final, contigo en cada paso.",
    items: [
      {
        step: "01",
        title: "Briefing",
        description:
          "Me cuentas todo sobre tu negocio, objetivos y lo que quieres comunicar. Cuanto más sepa, mejor el resultado.",
      },
      {
        step: "02",
        title: "Propuesta & Aprobación",
        description:
          "Reviso tu información, preparo la propuesta y definimos plazos, alcance y precios. Todo acordado antes de empezar.",
      },
      {
        step: "03",
        title: "Creación",
        description:
          "Trabajo con mucha atención a los detalles. Sigues el proceso y das feedback durante la creación.",
      },
      {
        step: "04",
        title: "Entrega",
        description:
          "Archivos organizados y listos para usar. Soporte para asegurar que todo llegue exactamente donde lo necesitas.",
      },
    ],
  },

  cta: {
    title: "¿Lista para tener un diseño que trabaja por ti?",
    sub: "Cuéntame qué necesitas y descubramos juntas si encajamos.",
    button: "Quiero un presupuesto",
  },

  about: {
    title: "Hola, soy Laura",
    paragraphs: [
      "Diseñadora apasionada por transformar ideas en visuales que comunican de verdad. Trabajo con marcas que quieren ser recordadas — no solo vistas.",
      "Tengo más de 2 años creando identidades visuales, posts para redes sociales y presentaciones que ayudan a los negocios a crecer con coherencia y estilo.",
      "Creo que el buen diseño no es solo estética: es estrategia, comunicación y resultados.",
    ],
    imageAlt: "Foto de Laura Nobre, diseñadora",
  },

  faq: {
    title: "Preguntas frecuentes",
    sub: "¿Tienes dudas? Probablemente alguien ya lo preguntó antes.",
    items: [
      {
        question: "¿Qué servicios ofreces?",
        answer:
          "Trabajo con diseño de posts para redes sociales, identidad visual completa y presentaciones en diapositivas. Cada servicio tiene alcance y plazos definidos en la propuesta.",
      },
      {
        question: "¿Cuál es el plazo de entrega?",
        answer:
          "¡Depende del proyecto! Un paquete de posts tiene un plazo diferente al de una identidad visual completa. Todos los plazos se acuerdan antes de empezar.",
      },
      {
        question: "¿Cómo funciona el proceso de revisión?",
        answer:
          "Cada proyecto incluye rondas de revisión para asegurar que el resultado sea exactamente como lo imaginaste. El número de rondas se define en la propuesta.",
      },
      {
        question: "¿Trabajas con contratos?",
        answer:
          "Sí. Todos los proyectos tienen contrato formal que describe alcance, plazos, valores y derechos. Transparencia de principio a fin.",
      },
      {
        question: "¿Cómo funciona el pago?",
        answer:
          "Generalmente en dos cuotas: parte al aprobar la propuesta y parte en la entrega. Puede variar según el proyecto — siempre discutido con anticipación.",
      },
      {
        question: "¿Los archivos entregados son míos?",
        answer:
          "¡Sí! Al final del proyecto recibes los archivos editables y finales (PDF, PNG, etc.) y los derechos de uso del material creado.",
      },
    ],
  },

  footer: {
    tagline: "Diseño que comunica, marca que crece.",
    nav: "Navegación",
    social: "Redes sociales",
    legal: "Legal",
    privacidade: "Política de Privacidad",
    termos: "Términos de Uso",
    cnpj: "CNPJ: __CNPJ__",
    credit: "Hecho con cariño por Laura Nobre",
    allRights: "Todos los derechos reservados.",
  },

  contact: {
    title: "¿Trabajamos juntas?",
    sub: "Cuéntame qué necesitas. Prometo responder rápido.",
    fields: {
      name: "Nombre completo",
      namePlaceholder: "¿Cómo puedo llamarte?",
      phone: "WhatsApp",
      phonePlaceholder: "(00) 00000-0000",
      email: "Email",
      emailPlaceholder: "tu@email.com",
      service: "Servicio de interés",
      servicePlaceholder: "¿Qué servicio necesitas?",
      serviceOptions: [
        "Diseño de Posts para Redes Sociales",
        "Identidad Visual",
        "Presentaciones",
      ],
      message: "Cuéntame más sobre el proyecto (opcional)",
      messagePlaceholder:
        "Háblame un poco sobre tu negocio, qué necesitas y cualquier detalle que creas importante.",
      lgpd: "Acepto la Política de Privacidad y autorizo el uso de mis datos para retorno de contacto.",
      submit: "Enviar mensaje",
      submitting: "Enviando...",
    },
    errors: {
      name: "El nombre es obligatorio",
      phone: "WhatsApp inválido",
      email: "Email inválido",
      service: "Selecciona un servicio",
      lgpd: "Debes aceptar para continuar",
      generic: "Algo salió mal. Inténtalo de nuevo en unos instantes.",
    },
  },

  thanks: {
    title: "¡Mensaje recibido!",
    sub: "Gracias por contactarme. Revisaré todo con atención y te responderé pronto por WhatsApp o email.",
    steps: [
      "Recibirás una respuesta en hasta 1 día hábil",
      "Hablaremos sobre tu proyecto en detalle",
      "Luego viene tu propuesta personalizada",
    ],
    followTitle: "Mientras tanto, sígueme en:",
    backHome: "Volver al inicio",
  },

  bio: {
    name: "Laura Nobre",
    role: "Diseñadora • Redes Sociales • Identidad Visual",
    bio: "Transformo ideas en diseño que comunica. Disponible para nuevos proyectos.",
    links: [
      { label: "Quiero un presupuesto", href: "/contato", highlight: true },
      { label: "Ver portafolio", href: "/portfolio" },
      { label: "Instagram", href: "https://www.instagram.com/lauranobredsgn/" },
      { label: "TikTok", href: "https://www.tiktok.com/@lauranobredsgn" },
      { label: "Behance", href: "https://www.behance.net/laura-nobre" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/laura-nobre-/" },
    ],
  },

  privacy: {
    title: "Política de Privacidad",
    lastUpdated: "Última actualización: mayo de 2025",
  },

  terms: {
    title: "Términos de Uso",
    lastUpdated: "Última actualización: mayo de 2025",
  },

  cookies: {
    message:
      "Este sitio usa cookies para mejorar tu experiencia y para análisis de marketing.",
    acceptAll: "Aceptar todos",
    essentialOnly: "Solo esenciales",
    privacyLink: "Política de Privacidad",
  },

  portfolio_page: {
    title: "Portafolio",
    sub: "Todos los proyectos, cada historia.",
    backToPortfolio: "← Volver al portafolio",
    challenge: "Desafío",
    solution: "Solución",
    category: "Categoría",
    cta: "¿Te gustó? Creemos algo juntas.",
    ctaButton: "Contáctame",
  },
};

export default es;
