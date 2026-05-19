export interface HighlightItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  ideal: string;
  icon: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BioLink {
  label: string;
  href: string;
  highlight?: boolean;
}

export interface Dictionary {
  lang: string;
  langLabel: string;

  nav: {
    services: string;
    portfolio: string;
    about: string;
    faq: string;
    contact: string;
  };

  hero: {
    headline: string;
    sub: string;
    cta: string;
    ctaSecondary: string;
  };

  highlights: readonly HighlightItem[];

  services: {
    title: string;
    sub: string;
    items: readonly ServiceItem[];
  };

  portfolio: {
    title: string;
    sub: string;
    viewAll: string;
    cta: string;
    ctaButton: string;
  };

  steps: {
    title: string;
    sub: string;
    items: readonly StepItem[];
  };

  cta: {
    title: string;
    sub: string;
    button: string;
  };

  about: {
    title: string;
    paragraphs: readonly string[];
    imageAlt: string;
  };

  faq: {
    title: string;
    sub: string;
    items: readonly FaqItem[];
  };

  footer: {
    tagline: string;
    nav: string;
    social: string;
    legal: string;
    privacidade: string;
    termos: string;
    cnpj: string;
    credit: string;
    allRights: string;
  };

  contact: {
    title: string;
    sub: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      service: string;
      servicePlaceholder: string;
      serviceOptions: readonly string[];
      message: string;
      messagePlaceholder: string;
      lgpd: string;
      submit: string;
      submitting: string;
    };
    errors: {
      name: string;
      phone: string;
      email: string;
      service: string;
      lgpd: string;
      generic: string;
    };
  };

  thanks: {
    title: string;
    sub: string;
    steps: readonly string[];
    followTitle: string;
    backHome: string;
  };

  bio: {
    name: string;
    role: string;
    bio: string;
    links: readonly BioLink[];
  };

  privacy: {
    title: string;
    lastUpdated: string;
  };

  terms: {
    title: string;
    lastUpdated: string;
  };

  cookies: {
    message: string;
    acceptAll: string;
    essentialOnly: string;
    privacyLink: string;
  };

  portfolio_page: {
    title: string;
    sub: string;
    backToPortfolio: string;
    challenge: string;
    solution: string;
    category: string;
    cta: string;
    ctaButton: string;
  };
}
