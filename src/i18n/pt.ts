import type { Dictionary } from "./types";

const pt: Dictionary = {
  lang: "pt",
  langLabel: "PT",

  nav: {
    services: "Serviços",
    portfolio: "Portfólio",
    about: "Sobre",
    faq: "FAQ",
    contact: "Fale comigo",
  },

  hero: {
    headline: "Design que faz sua marca\nparecer exatamente o que ela é.",
    sub: "Posts para redes sociais, identidade visual e apresentações que param o scroll — e ficam na memória.",
    cta: "Vamos trabalhar juntas",
    ctaSecondary: "Ver portfólio",
  },

  highlights: [
    { value: "+20", label: "marcas atendidas" },
    { value: "+2 anos", label: "de experiência" },
    { value: "Especialista", label: "em design de marcas e redes sociais" },
  ],

  services: {
    title: "O que eu faço",
    sub: "Escolha o serviço que faz sentido para o momento do seu negócio.",
    items: [
      {
        title: "Design de Posts para Social Media",
        description:
          "Conteúdo visual que conversa, engaja e representa sua marca com consistência em cada publicação.",
        ideal: "Ideal para quem quer presença digital forte sem dor de cabeça com o visual.",
        icon: "ImageIcon",
      },
      {
        title: "Identidade Visual",
        description:
          "Logo, paleta, tipografia e tudo que faz sua marca ser reconhecida à primeira vista — e lembrada depois.",
        ideal: "Ideal para negócios que estão nascendo ou reposicionando sua imagem no mercado.",
        icon: "Palette",
      },
      {
        title: "Apresentações",
        description:
          "Slides que comunicam com clareza, prendem a atenção e fazem você chegar em qualquer reunião com confiança.",
        ideal: "Ideal para quem precisa vender uma ideia, fechar um cliente ou impressionar em qualquer pitch.",
        icon: "Presentation",
      },
    ],
  },

  portfolio: {
    title: "Portfólio",
    sub: "Uma amostra do que já foi feito — cada projeto com sua história.",
    viewAll: "Ver projeto completo",
    cta: "Quer algo assim para você?",
    ctaButton: "Vamos conversar",
  },

  steps: {
    title: "Como funciona",
    sub: "Sem segredo, sem enrolação. Do briefing ao arquivo final com você.",
    items: [
      {
        step: "01",
        title: "Briefing",
        description:
          "Você me conta tudo sobre seu negócio, objetivos e o que você quer comunicar. Quanto mais eu souber, melhor o resultado.",
      },
      {
        step: "02",
        title: "Proposta & Aprovação",
        description:
          "Recebo suas informações, monto a proposta e definimos prazos, escopo e valores. Tudo alinhado antes de começar.",
      },
      {
        step: "03",
        title: "Criação",
        description:
          "Mão na massa com muita atenção aos detalhes. Você acompanha o processo e dá feedbacks ao longo da criação.",
      },
      {
        step: "04",
        title: "Entrega",
        description:
          "Arquivos organizados, prontos para usar. Suporte para garantir que tudo chegue certinho onde você precisa.",
      },
    ],
  },

  cta: {
    title: "Pronta para ter um design que trabalha por você?",
    sub: "Me conta o que você precisa e a gente descobre juntas se faz sentido trabalhar juntas.",
    button: "Quero um orçamento",
  },

  about: {
    title: "Oi, eu sou a Laura",
    paragraphs: [
      "Designer apaixonada por transformar ideias em visuais que comunicam de verdade. Trabalho com marcas que querem ser lembradas — não só vistas.",
      "Tenho mais de 2 anos criando identidades visuais, posts para redes sociais e apresentações que ajudam negócios a crescer com consistência e estilo.",
      "Acredito que bom design não é só estética: é estratégia, é comunicação, é resultado.",
    ],
    imageAlt: "Foto de Laura Nobre, designer",
  },

  faq: {
    title: "Perguntas frequentes",
    sub: "Tem dúvida? Provavelmente alguém já perguntou isso antes.",
    items: [
      {
        question: "Quais serviços você oferece?",
        answer:
          "Trabalho com design de posts para redes sociais, identidade visual completa e apresentações em slides. Cada serviço tem escopo e prazo definidos na proposta.",
      },
      {
        question: "Qual é o prazo de entrega?",
        answer:
          "Depende do projeto! Um pacote de posts tem prazo diferente de uma identidade visual completa. Todos os prazos são combinados antes de começarmos.",
      },
      {
        question: "Como funciona o processo de revisão?",
        answer:
          "Cada projeto inclui rodadas de revisão para garantir que o resultado esteja exatamente como você imaginou. O número de rodadas é definido na proposta.",
      },
      {
        question: "Trabalha com contratos?",
        answer:
          "Sim. Todos os projetos têm contrato formal descrevendo escopo, prazos, valores e direitos. Transparência do início ao fim.",
      },
      {
        question: "Como funciona o pagamento?",
        answer:
          "Geralmente é feito em duas parcelas: parte na aprovação da proposta e parte na entrega. Pode variar conforme o projeto — tudo discutido com antecedência.",
      },
      {
        question: "Os arquivos entregues são meus?",
        answer:
          "Sim! Ao final do projeto você recebe os arquivos editáveis e os finais (PDF, PNG, etc.) e os direitos de uso do material criado.",
      },
    ],
  },

  footer: {
    tagline: "Design que comunica, marca que cresce.",
    nav: "Navegação",
    social: "Redes sociais",
    legal: "Legal",
    privacidade: "Política de Privacidade",
    termos: "Termos de Uso",
    cnpj: "CNPJ: __CNPJ__",
    credit: "Feito com carinho por Laura Nobre",
    allRights: "Todos os direitos reservados.",
  },

  contact: {
    title: "Vamos trabalhar juntas?",
    sub: "Me conta o que você precisa. Prometo responder rápido.",
    fields: {
      name: "Nome completo",
      namePlaceholder: "Como posso te chamar?",
      phone: "WhatsApp",
      phonePlaceholder: "(00) 00000-0000",
      email: "E-mail",
      emailPlaceholder: "seu@email.com",
      service: "Serviço de interesse",
      servicePlaceholder: "Qual serviço você precisa?",
      serviceOptions: [
        "Design de Posts para Social Media",
        "Identidade Visual",
        "Apresentações",
      ],
      message: "Conta mais sobre o projeto (opcional)",
      messagePlaceholder:
        "Me diga um pouco sobre seu negócio, o que você precisa e qualquer detalhe que ache importante.",
      lgpd: "Concordo com a Política de Privacidade e autorizo o uso dos meus dados para retorno de contato.",
      submit: "Enviar mensagem",
      submitting: "Enviando...",
    },
    errors: {
      name: "Nome é obrigatório",
      phone: "WhatsApp inválido",
      email: "E-mail inválido",
      service: "Selecione um serviço",
      lgpd: "É necessário aceitar para continuar",
      generic: "Algo deu errado. Tente novamente em alguns instantes.",
    },
  },

  thanks: {
    title: "Mensagem recebida!",
    sub: "Obrigada pelo contato. Vou analisar tudo com atenção e te respondo em breve pelo WhatsApp ou e-mail.",
    steps: [
      "Você receberá um retorno em até 1 dia útil",
      "Vamos conversar sobre o seu projeto em detalhes",
      "Daí vem a proposta personalizada para você",
    ],
    followTitle: "Enquanto isso, me segue nas redes:",
    backHome: "Voltar para o início",
  },

  bio: {
    name: "Laura Nobre",
    role: "Designer • Social Media • Identidade Visual",
    bio: "Transformo ideias em design que comunica. Disponível para novos projetos.",
    links: [
      { label: "Quero um orçamento", href: "/contato", highlight: true },
      { label: "Ver portfólio", href: "/portfolio" },
      { label: "Instagram", href: "https://www.instagram.com/lauranobredsgn/" },
      { label: "TikTok", href: "https://www.tiktok.com/@lauranobredsgn" },
      { label: "Behance", href: "https://www.behance.net/laura-nobre" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/laura-nobre-/" },
    ],
  },

  privacy: {
    title: "Política de Privacidade",
    lastUpdated: "Última atualização: maio de 2025",
  },

  terms: {
    title: "Termos de Uso",
    lastUpdated: "Última atualização: maio de 2025",
  },

  cookies: {
    message:
      "Este site usa cookies para melhorar sua experiência e para análise de marketing.",
    acceptAll: "Aceitar todos",
    essentialOnly: "Apenas essenciais",
    privacyLink: "Política de Privacidade",
  },

  portfolio_page: {
    title: "Portfólio",
    sub: "Todos os projetos, cada história.",
    backToPortfolio: "← Voltar ao portfólio",
    challenge: "Desafio",
    solution: "Solução",
    category: "Categoria",
    cta: "Gostou? Vamos criar algo juntas.",
    ctaButton: "Entrar em contato",
  },
};

export type { Dictionary } from "./types";
export default pt;
