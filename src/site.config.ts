import { Inter, Montserrat, Sora } from "next/font/google";

/**
 * IDENTIDADE DO CLIENTE — Jônas Pastore.
 *
 * Textos, links, cores e fontes vêm do site anterior (GreatPages, set/2026):
 * Sora nos títulos e botões, Montserrat no texto, amarelo #FFB30F nos botões,
 * azul #3987C5 no apoio e o prata do logo (#C5C5C5 → #F1F1F1) sobre fundo preto.
 * A landing do Doutor das Vendas tem identidade própria (Inter + azul #009DFF).
 */

// ---------------------------------------------------------------------------
// Fontes (Google Fonts via next/font). Os argumentos precisam ser literais.
// ---------------------------------------------------------------------------
export const displayFont = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const bodyFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

/** Fonte da landing Doutor das Vendas (a mesma da página original). */
export const landingFont = Inter({
  subsets: ["latin"],
  variable: "--font-landing",
  display: "swap",
});

export type NavLink = { label: string; href: string };
export type Service = { title: string; description: string };

export const siteConfig = {
  name: "Jônas Pastore",
  /** Empresa responsável pelo site (CNPJ 50.487.151/0001-94, São Paulo/SP). */
  legalName: "EP Escola de Planejados Cursos e Consultoria Ltda.",
  cnpj: "50.487.151/0001-94",
  /** Frase do topo do site original. */
  tagline: "O ex frentista que te mostra como revolucionar seus resultados seguindo princípios.",
  description:
    "Jônas Pastore, de frentista a fundador da Casa 46: mentoria, treinamentos e palestras de vendas e gestão para empresários do setor de móveis planejados.",
  /** Domínio de produção: com https, com www e sem barra no fim (o CMS reconhece o site por ele). */
  url: "https://www.jonaspastore.com.br",
  locale: "pt_BR",
  language: "pt-BR",

  logo: { src: "/marca/jonas-pastore-logo.svg", width: 241, height: 105 },
  ogImage: "/og-jonas-pastore.jpg",

  /** Marca pessoal sem atendimento presencial: Organization (sem endereço no JSON-LD). */
  schemaType: "Organization",

  nav: [
    { label: "Links", href: "/#links" },
    { label: "Doutor das Vendas", href: "/doutor-das-vendas" },
    { label: "Sobre", href: "/sobre" },
    { label: "Blog", href: "/blog" },
  ] satisfies NavLink[],

  contact: {
    /** WhatsApp do botão "Fale comigo" (também é o suporte do Doutor das Vendas). */
    whatsapp: "5511963352754",
    whatsappMessage: "Olá! Vim pelo site do Jônas Pastore.",
    phone: "(11) 9 6335-2754",
    phoneHref: "+5511963352754",
    email: "",
    address: {
      street: "",
      neighborhood: "",
      city: "São Paulo",
      state: "SP",
      postalCode: "",
      country: "BR",
    },
    mapsUrl: "",
    hours: "",
    openingHoursSpec: [] as string[],
    areaServed: "Brasil, México e Estados Unidos",
  },

  /** Perfis oficiais que aparecem no site original (entram no JSON-LD como sameAs). */
  social: [
    { label: "YouTube", href: "https://www.youtube.com/@J%C3%B4nasPastore" },
    { label: "TikTok", href: "https://www.tiktok.com/@jonaspastore" },
  ] satisfies NavLink[],

  /** Frentes de trabalho (JSON-LD knowsAbout e /sobre). */
  services: [
    {
      title: "Mentoria e mastermind",
      description: "Programas de mentoria e mastermind que já alcançaram empresários no Brasil, no México e nos Estados Unidos.",
    },
    {
      title: "Treinamentos e palestras",
      description: "Treinamentos e palestras personalizados para empresas, seminários e eventos.",
    },
    {
      title: "Doutor das Vendas",
      description: "Treinamento on-line de 3 horas para você se tornar um especialista em vendas com técnicas usadas no próprio negócio.",
    },
    {
      title: "Imersão A Revolução",
      description: "Dois dias de imersão intensiva sobre os 4 pilares para aumentar o valor da marca, estruturar processos e assumir a gestão da empresa.",
    },
  ] satisfies Service[],

  about: {
    headline: "De frentista de posto de combustível a fundador da Casa 46.",
    paragraphs: [
      "Jônas Pastore começou como frentista de posto de combustível e fundou a Casa 46, marca de móveis personalizados que chegou a 93% de índice de satisfação de clientes.",
      "Triplicou o ticket médio em 2 anos e posicionou a marca na vanguarda do setor na internet com o Método BVP.",
      "Auxiliou centenas de empresários no Brasil todo com treinamentos e gestão, impactando milhares de profissionais do segmento moveleiro, e participou do processo de IPO da Unicasa como Gerente Nacional.",
    ],
    facts: [] as { value: string; label: string }[],
    expert: {
      name: "Jônas Pastore",
      credentials: "Fundador da Casa 46 e da Escola de Planejados, mentor de empresários do setor moveleiro",
      bio: "De frentista a fundador da Casa 46. Triplicou o ticket médio em 2 anos com o Método BVP e participou do IPO da Unicasa como Gerente Nacional.",
    },
  },

  home: {
    heroTitle: "O ex frentista que te mostra como Revolucionar seus resultados seguindo princípios.",
    heroText: "Descubra seus próximos passos.",
    primaryCta: "Acesse os links abaixo",
    secondaryCta: "",
    heroImage: "/marca/hero-desktop.png",
    heroImageAlt: "Jônas Pastore de terno escuro, em retrato com luz lateral",
  },

  blog: {
    title: "Blog",
    description: "Artigos do Jônas Pastore sobre vendas, gestão e crescimento de empresas de móveis planejados.",
    perPage: 12,
  },

  cta: {
    title: "Quer conversar com o Jônas?",
    text: "Fale com o time pelo WhatsApp e descubra qual é o seu próximo passo.",
    button: "Quero falar agora",
  },

  /** CORES — fundo preto, texto claro, amarelo dos botões do site original. */
  theme: {
    brand: "#FFB30F", // amarelo dos botões
    brandContrast: "#000000", // texto sobre o amarelo (11,9:1)
    brandSoft: "#1C1608", // fundo suave do amarelo
    ink: "#E5E5E5", // texto principal (16,4:1 sobre o preto)
    muted: "#91999D", // texto secundário do rodapé original (7,2:1)
    surface: "#000000", // fundo da página
    surfaceAlt: "#111111", // grafite (caixas, seções alternadas)
    line: "#262626", // bordas e divisórias
    radius: "8px", // arredondamento dos botões originais
  },
};

export type SiteConfig = typeof siteConfig;
