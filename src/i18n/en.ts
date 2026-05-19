import type { Dictionary } from "./types";

const en: Dictionary = {
  lang: "en",
  langLabel: "EN",

  nav: {
    services: "Services",
    portfolio: "Portfolio",
    about: "About",
    faq: "FAQ",
    contact: "Get in touch",
  },

  hero: {
    headline: "Design that makes your brand\nlook exactly like what it is.",
    sub: "Social media posts, brand identity, and presentations that stop the scroll — and stay in memory.",
    cta: "Let's work together",
    ctaSecondary: "View portfolio",
  },

  highlights: [
    { value: "+20", label: "brands served" },
    { value: "+2 years", label: "of experience" },
    { value: "Specialist", label: "in brand & social media design" },
  ],

  services: {
    title: "What I do",
    sub: "Choose the service that fits your business right now.",
    items: [
      {
        title: "Social Media Post Design",
        description:
          "Visual content that engages, communicates, and consistently represents your brand on every post.",
        ideal: "Ideal for those who want a strong digital presence without worrying about visuals.",
        icon: "ImageIcon",
      },
      {
        title: "Brand Identity",
        description:
          "Logo, palette, typography, and everything that makes your brand recognizable at first glance — and remembered after.",
        ideal: "Ideal for businesses starting out or repositioning their image in the market.",
        icon: "Palette",
      },
      {
        title: "Presentations",
        description:
          "Slides that communicate clearly, hold attention, and let you walk into any meeting with confidence.",
        ideal: "Ideal for anyone who needs to sell an idea, close a client, or impress in any pitch.",
        icon: "Presentation",
      },
    ],
  },

  portfolio: {
    title: "Portfolio",
    sub: "A sample of what's been done — each project with its own story.",
    viewAll: "View full project",
    cta: "Want something like this for you?",
    ctaButton: "Let's talk",
  },

  steps: {
    title: "How it works",
    sub: "No mystery, no runaround. From briefing to final file, with you every step.",
    items: [
      {
        step: "01",
        title: "Briefing",
        description:
          "You tell me everything about your business, goals, and what you want to communicate. The more I know, the better the result.",
      },
      {
        step: "02",
        title: "Proposal & Approval",
        description:
          "I review your info, put together the proposal, and we define timelines, scope, and pricing. All aligned before we start.",
      },
      {
        step: "03",
        title: "Creation",
        description:
          "Hands-on work with lots of attention to detail. You follow the process and give feedback throughout.",
      },
      {
        step: "04",
        title: "Delivery",
        description:
          "Organized files, ready to use. Support to make sure everything arrives exactly where you need it.",
      },
    ],
  },

  cta: {
    title: "Ready for design that works for you?",
    sub: "Tell me what you need and we'll find out together if we're a good fit.",
    button: "Get a quote",
  },

  about: {
    title: "Hi, I'm Laura",
    paragraphs: [
      "A designer passionate about turning ideas into visuals that truly communicate. I work with brands that want to be remembered — not just seen.",
      "I have over 2 years creating brand identities, social media posts, and presentations that help businesses grow with consistency and style.",
      "I believe good design isn't just aesthetics: it's strategy, communication, and results.",
    ],
    imageAlt: "Photo of Laura Nobre, designer",
  },

  faq: {
    title: "Frequently asked questions",
    sub: "Have a question? Someone's probably asked it before.",
    items: [
      {
        question: "What services do you offer?",
        answer:
          "I work with social media post design, complete brand identity, and slide presentations. Each service has a defined scope and timeline set in the proposal.",
      },
      {
        question: "What's the delivery timeline?",
        answer:
          "It depends on the project! A post package has a different timeline than a full brand identity. All timelines are agreed upon before we start.",
      },
      {
        question: "How does the revision process work?",
        answer:
          "Each project includes revision rounds to ensure the result is exactly as you envisioned. The number of rounds is defined in the proposal.",
      },
      {
        question: "Do you work with contracts?",
        answer:
          "Yes. All projects have a formal contract describing scope, timelines, values, and rights. Full transparency from start to finish.",
      },
      {
        question: "How does payment work?",
        answer:
          "Usually in two installments: part upon proposal approval and part at delivery. May vary by project — always discussed in advance.",
      },
      {
        question: "Are the delivered files mine?",
        answer:
          "Yes! At the end of the project you receive editable and final files (PDF, PNG, etc.) along with usage rights for the created material.",
      },
    ],
  },

  footer: {
    tagline: "Design that communicates, brand that grows.",
    nav: "Navigation",
    social: "Social media",
    legal: "Legal",
    privacidade: "Privacy Policy",
    termos: "Terms of Use",
    cnpj: "CNPJ: __CNPJ__",
    credit: "Made with care by Laura Nobre",
    allRights: "All rights reserved.",
  },

  contact: {
    title: "Want to work together?",
    sub: "Tell me what you need. I promise to reply quickly.",
    fields: {
      name: "Full name",
      namePlaceholder: "What can I call you?",
      phone: "WhatsApp",
      phonePlaceholder: "(00) 00000-0000",
      email: "Email",
      emailPlaceholder: "your@email.com",
      service: "Service of interest",
      servicePlaceholder: "Which service do you need?",
      serviceOptions: [
        "Social Media Post Design",
        "Brand Identity",
        "Presentations",
      ],
      message: "Tell me more about the project (optional)",
      messagePlaceholder:
        "Tell me a bit about your business, what you need, and any details you think are important.",
      lgpd: "I agree with the Privacy Policy and authorize the use of my data for contact purposes.",
      submit: "Send message",
      submitting: "Sending...",
    },
    errors: {
      name: "Name is required",
      phone: "Invalid WhatsApp number",
      email: "Invalid email",
      service: "Please select a service",
      lgpd: "You must accept to continue",
      generic: "Something went wrong. Please try again in a moment.",
    },
  },

  thanks: {
    title: "Message received!",
    sub: "Thank you for reaching out. I'll review everything carefully and get back to you soon via WhatsApp or email.",
    steps: [
      "You'll receive a reply within 1 business day",
      "We'll talk about your project in detail",
      "Then comes your personalized proposal",
    ],
    followTitle: "In the meantime, follow me:",
    backHome: "Back to homepage",
  },

  bio: {
    name: "Laura Nobre",
    role: "Designer • Social Media • Brand Identity",
    bio: "Turning ideas into design that communicates. Available for new projects.",
    links: [
      { label: "Get a quote", href: "/contato", highlight: true },
      { label: "View portfolio", href: "/portfolio" },
      { label: "Instagram", href: "https://www.instagram.com/lauranobredsgn/" },
      { label: "TikTok", href: "https://www.tiktok.com/@lauranobredsgn" },
      { label: "Behance", href: "https://www.behance.net/laura-nobre" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/laura-nobre-/" },
    ],
  },

  privacy: {
    title: "Privacy Policy",
    lastUpdated: "Last updated: May 2025",
  },

  terms: {
    title: "Terms of Use",
    lastUpdated: "Last updated: May 2025",
  },

  cookies: {
    message:
      "This site uses cookies to improve your experience and for marketing analysis.",
    acceptAll: "Accept all",
    essentialOnly: "Essential only",
    privacyLink: "Privacy Policy",
  },

  portfolio_page: {
    title: "Portfolio",
    sub: "All projects, each with its story.",
    backToPortfolio: "← Back to portfolio",
    challenge: "Challenge",
    solution: "Solution",
    category: "Category",
    cta: "Like what you see? Let's create something together.",
    ctaButton: "Get in touch",
  },
};

export default en;
