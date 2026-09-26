/**
 * Cards de links, na ordem e com os destinos do site original (GreatPages).
 * As artes são as mesmas; o `alt` transcreve o texto que está dentro de cada imagem
 * (leitores de tela e buscadores de IA leem o conteúdo do card por ele).
 */
export type LinkCard = {
  id: string;
  title: string;
  image: string;
  alt: string;
  href: string;
  button: string;
};

const WA_MENTORIA =
  "https://wa.me/5511993439026?text=Ol%C3%A1%20quero%20saber%20mais%20sobre%20as%20Mentorias%20e%20grupo%20de%20Master%20Mind";
const WA_TREINAMENTOS =
  "https://wa.me/5511993439026?text=Ol%C3%A1%20quero%20saber%20mais%20sobre%20os%20treinamentos%20e%20palestras%20com%20J%C3%B4nas%20Pastore";

const cards = {
  comunidade: {
    id: "comunidade-escola-de-planejados",
    title: "Comunidade Escola de Planejados",
    image: "/cards/comunidade-escola.jpg",
    alt: "Comunidade Escola de Planejados: a união como nunca vista.",
    href: "https://www.escoladeplanejados.com.br/",
    button: "Quero fazer parte",
  },
  imersao: {
    id: "imersao-a-revolucao",
    title: "Imersão A Revolução",
    image: "/cards/imersao-revolucao.png",
    alt: "Imersão A Revolução. Transforme seu negócio com os 4 pilares para triplicar seu faturamento. Em dois dias de imersão intensiva, você vai aprender como aumentar o valor da sua marca, estruturar processos sólidos e assumir o controle total da gestão da sua empresa. Faça parte da Revolução!",
    href: "https://wa.link/88e6hq",
    button: "Quero fazer parte",
  },
  revolucao: {
    id: "a-revolucao",
    title: "A Revolução",
    image: "/cards/revolucao.png",
    alt: "A Revolução. Transforme seu negócio com os 4 pilares para triplicar seu faturamento. Em dois dias de imersão intensiva, você vai aprender como aumentar o valor da sua marca, estruturar processos sólidos e assumir o controle total da gestão da sua empresa. Faça parte da Revolução!",
    href: "https://www.escoladeplanejados.com.br/",
    button: "Quero fazer parte",
  },
  doutor: {
    id: "doutor-das-vendas",
    title: "Doutor das Vendas",
    image: "/cards/doutor-das-vendas.png",
    alt: "Doutor das Vendas: nosso treinamento de 3 horas para você se tornar um especialista em vendas utilizando técnicas comprovadas em meu próprio negócio.",
    href: "/doutor-das-vendas",
    button: "Quero fazer parte",
  },
  escola: {
    id: "escola-de-planejados",
    title: "Escola de Planejados",
    image: "/cards/escola-de-planejados.webp",
    alt: "Escola de Planejados: a união do segmento consolidada em um braço educacional, conheça mais sobre a Escola de Planejados.",
    href: "https://www.escoladeplanejados.com.br/",
    button: "Quero fazer parte",
  },
  mentoria: {
    id: "mentoria",
    title: "Mentoria",
    image: "/cards/mentoria.png",
    alt: "Mentoria: conheça nossos programas de mentoria e mastermind que têm alcançado o Brasil, o México e os Estados Unidos.",
    href: WA_MENTORIA,
    button: "Quero fazer parte",
  },
  treinamento: {
    id: "treinamento-e-palestras",
    title: "Treinamento e Palestras",
    image: "/cards/treinamento-e-palestras.png",
    alt: "Treinamento e Palestras: treinamentos e palestras personalizados para empresas, seminários e eventos.",
    href: WA_TREINAMENTOS,
    button: "Quero fazer parte",
  },
  youtube: {
    id: "canal-youtube",
    title: "Meu canal no YouTube",
    image: "/cards/youtube-jonas.png",
    alt: "Meu canal no YouTube: conheça meu canal com conteúdos e aulas poderosas.",
    href: "https://www.youtube.com/@J%C3%B4nasPastore",
    button: "Quero me inscrever",
  },
  youtubeEscola: {
    id: "canal-escola-de-planejados",
    title: "Canal Escola de Planejados",
    image: "/cards/youtube-escola.png",
    alt: "Canal Escola de Planejados: conheça e se inscreva no canal da Escola de Planejados no YouTube.",
    href: "https://www.youtube.com/@escoladeplanejados",
    button: "Quero me inscrever",
  },
  tiktok: {
    id: "tiktok",
    title: "Canal TikTok Jônas",
    image: "/cards/tiktok.png",
    alt: "Canal TikTok Jônas.",
    href: "https://www.tiktok.com/@jonaspastore?is_from_webapp=1&sender_device=pc",
    button: "Quero seguir agora",
  },
  casa46: {
    id: "casa-46",
    title: "Site oficial Casa 46",
    image: "/cards/casa-46.png",
    alt: "Site oficial Casa 46.",
    href: "https://www.casa46.com.br",
    button: "Acessar o site",
  },
  time: {
    id: "faca-parte-do-time",
    title: "Faça parte do meu time",
    image: "/cards/faca-parte-do-time.png",
    alt: "Faça parte do meu time.",
    href: "https://docs.google.com/forms/d/e/1FAIpQLSdooobeJHFhWAoIp-f8gu_bgiSmqGX0C5_Ldh928FThIAcTCg/viewform",
    button: "Quero fazer parte",
  },
  whatsapp: {
    id: "fale-comigo",
    title: "Fale comigo",
    image: "/cards/fale-comigo.png",
    alt: "Fale comigo pelo WhatsApp.",
    href: "https://api.whatsapp.com/send/?phone=5511963352754&text&type=phone_number&app_absent=0",
    button: "Quero falar agora",
  },
} satisfies Record<string, LinkCard>;

/** Página inicial (/): mesma sequência do site original. */
export const homeCards: LinkCard[] = [
  cards.revolucao,
  cards.doutor,
  cards.escola,
  cards.mentoria,
  cards.treinamento,
  cards.youtube,
  cards.youtubeEscola,
  cards.tiktok,
  cards.casa46,
  cards.time,
  cards.whatsapp,
];

/** Página /links (versão da bio): começa pela Comunidade e pela Imersão. */
export const bioCards: LinkCard[] = [
  cards.comunidade,
  cards.imersao,
  cards.doutor,
  cards.escola,
  cards.mentoria,
  cards.treinamento,
  cards.youtube,
  cards.youtubeEscola,
  cards.tiktok,
  cards.casa46,
  cards.time,
  cards.whatsapp,
];
