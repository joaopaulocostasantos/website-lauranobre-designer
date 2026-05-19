export interface PortfolioProject {
  slug: string;
  title: string;
  category: "social-media" | "identidade-visual" | "apresentacao";
  coverImage: string;
  galleryImages: string[];
  description: string;
  challenge: string;
  solution: string;
  client: string;
  year: string;
}

export const projects: PortfolioProject[] = [
  {
    slug: "marca-flor-studio",
    title: "Flor Studio",
    category: "identidade-visual",
    coverImage: "/portfolio/projeto-01.jpg",
    galleryImages: [
      "/portfolio/projeto-01-a.jpg",
      "/portfolio/projeto-01-b.jpg",
      "/portfolio/projeto-01-c.jpg",
    ],
    description:
      "Identidade visual completa para estúdio de pilates e bem-estar. Da logo ao manual de marca.",
    challenge:
      "O cliente precisava de uma identidade que transmitisse leveza e profissionalismo, diferenciando-se em um mercado saturado de marcas genéricas.",
    solution:
      "Desenvolvemos uma marca com tipografia elegante, paleta em tons terrosos e elementos florais abstratos que comunicam bem-estar sem ser clichê.",
    client: "Flor Studio",
    year: "2024",
  },
  {
    slug: "social-media-cafeteria-da-praia",
    title: "Cafeteria da Praia",
    category: "social-media",
    coverImage: "/portfolio/projeto-02.jpg",
    galleryImages: [
      "/portfolio/projeto-02-a.jpg",
      "/portfolio/projeto-02-b.jpg",
      "/portfolio/projeto-02-c.jpg",
    ],
    description:
      "Pacote mensal de posts para Instagram de cafeteria artesanal à beira-mar.",
    challenge:
      "Criar conteúdo visual consistente que capturasse o ambiente relaxante da cafeteria e aumentasse o engajamento no Instagram.",
    solution:
      "Desenvolvemos um sistema de templates com fotografia de produto, paleta quente e tipografia descontraída que reflete a vibe do local.",
    client: "Cafeteria da Praia",
    year: "2024",
  },
  {
    slug: "pitch-deck-techstart",
    title: "TechStart — Pitch Deck",
    category: "apresentacao",
    coverImage: "/portfolio/projeto-03.jpg",
    galleryImages: [
      "/portfolio/projeto-03-a.jpg",
      "/portfolio/projeto-03-b.jpg",
      "/portfolio/projeto-03-c.jpg",
    ],
    description:
      "Apresentação de pitch para startup de tecnologia para captação de investimento série A.",
    challenge:
      "Transformar um deck denso e confuso em uma apresentação clara, impactante e que vendesse a visão da empresa em 15 slides.",
    solution:
      "Reestruturamos a narrativa visual com hierarquia clara, dados apresentados em gráficos elegantes e design que transmite credibilidade e inovação.",
    client: "TechStart",
    year: "2025",
  },
  {
    slug: "marca-consultoria-gomes",
    title: "Consultoria Gomes",
    category: "identidade-visual",
    coverImage: "/portfolio/projeto-04.jpg",
    galleryImages: [
      "/portfolio/projeto-04-a.jpg",
      "/portfolio/projeto-04-b.jpg",
      "/portfolio/projeto-04-c.jpg",
    ],
    description:
      "Identidade visual para escritório de consultoria jurídica empresarial.",
    challenge:
      "Criar uma marca séria e confiável, sem cair no lugar-comum das marcas jurídicas tradicionais.",
    solution:
      "Logo minimalista com monograma sofisticado, paleta em azul-marinho e dourado, aplicada com elegância em todos os materiais.",
    client: "Consultoria Gomes",
    year: "2024",
  },
  {
    slug: "social-media-nutri-vida",
    title: "Nutri Vida",
    category: "social-media",
    coverImage: "/portfolio/projeto-05.jpg",
    galleryImages: [
      "/portfolio/projeto-05-a.jpg",
      "/portfolio/projeto-05-b.jpg",
      "/portfolio/projeto-05-c.jpg",
    ],
    description:
      "Design de posts educativos e promocionais para nutricionista clínica.",
    challenge:
      "Criar conteúdo que equilibrasse informação técnica com linguagem acessível, tornando a conta mais atrativa e gerando consultas.",
    solution:
      "Sistema de posts com templates de dicas, receitas e depoimentos, todos em paleta verde e branco que remete à saúde sem ser monótono.",
    client: "Nutri Vida",
    year: "2025",
  },
  {
    slug: "apresentacao-workshop-criativo",
    title: "Workshop Criativo",
    category: "apresentacao",
    coverImage: "/portfolio/projeto-06.jpg",
    galleryImages: [
      "/portfolio/projeto-06-a.jpg",
      "/portfolio/projeto-06-b.jpg",
      "/portfolio/projeto-06-c.jpg",
    ],
    description:
      "Material de apoio visual para workshop de empreendedorismo criativo.",
    challenge:
      "Criar slides que mantivessem a audiência engajada por 3 horas de conteúdo intenso, sem cair na monotonia.",
    solution:
      "Design dinâmico com transições suaves, uso de ícones ilustrativos, variação de layouts e cores vibrantes que mantêm a energia alta.",
    client: "Workshop Criativo",
    year: "2025",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs() {
  return projects.map((p) => p.slug);
}
