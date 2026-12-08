import boxeImage from "@/assets/photos/modalities/boxe.webp";
import heroImage from "@/assets/photos/hero/hero-combate.webp";
import jiuJitsuImage from "@/assets/jiu-jitsu.webp";
import kidsImage from "@/assets/kids-training.webp";
import muayThaiImage from "@/assets/photos/modalities/muay-thai.webp";
import professorImage from "@/assets/photos/professor/jefferson-liu.webp";
import communityImage from "@/assets/photos/gallery/comunidade.webp";
import conquistasImage from "@/assets/photos/gallery/conquistas.webp";
import combateOneImage from "@/assets/photos/gallery/combate-01.webp";
import combateTwoImage from "@/assets/photos/gallery/combate-02.webp";

export const siteConfig = {
  name: "Meu Treino Diário",
  fullName: "Escola de Lutas Meu Treino Diário",
  city: "Itabira",
  state: "Minas Gerais",
  instagramUrl: "https://www.instagram.com/meutreinodiario_/",
  professorInstagramUrl: "https://www.instagram.com/jeffersonliu2022/",
  // Use somente números, com código do país + DDD + número. Exemplo de formato: 5511999999999.
  // Enquanto estiver vazio, todos os CTAs de contato usam o Instagram oficial da escola.
  whatsappNumber: "",
  mapsUrl:
    "https://www.google.com/maps/place/Tv.+Avelar+Machado,+46+-+Hamilton,+Itabira+-+MG,+35900-519/@-19.6427579,-43.2379353,17z/",
  mapsEmbedUrl: "https://www.google.com/maps?q=-19.6427579,-43.2379353&z=17&output=embed",
  address: {
    street: "Travessa Avelar Machado, 46",
    neighborhood: "Bairro Hamilton",
    city: "Itabira",
    state: "MG",
    postalCode: "35900-519",
  },
} as const;

export const navigation = [
  { label: "Modalidades", href: "#modalidades" },
  { label: "Infantil", href: "#infantil" },
  { label: "Nossa história", href: "#historia" },
  { label: "Professor", href: "#professor" },
  { label: "Galeria", href: "#galeria" },
  { label: "Nova sede", href: "#localizacao" },
] as const;

export const hero = {
  image: heroImage,
  eyebrow: "ESCOLA DE LUTAS · ITABIRA",
  titleLineOne: "MAIS QUE LUTAR.",
  titleLineTwo: "É EVOLUIR",
  titleLineThree: "TODOS OS DIAS.",
  description: "Disciplina, respeito e superação fazem parte de cada treino.",
};

export const modalities = [
  {
    id: "muay-thai",
    number: "01",
    name: "MUAY THAI",
    kicker: "Técnica, ritmo e presença",
    description:
      "Uma arte de combate que combina golpes, movimentação e consciência corporal. Cada treino é uma oportunidade para desenvolver disciplina, controle e confiança.",
    image: muayThaiImage,
    alt: "Atleta executando chute alto durante treino de Muay Thai da Meu Treino Diário",
    position: "center",
  },
  {
    id: "jiu-jitsu",
    number: "02",
    name: "JIU-JITSU",
    kicker: "Estratégia, controle e evolução",
    description:
      "Técnica e raciocínio se encontram no tatame. O Jiu-Jitsu convida a compreender cada posição, respeitar o parceiro e construir evolução com consistência.",
    image: jiuJitsuImage,
    alt: "Imagem ilustrativa temporária de praticantes adultos em uma posição técnica de Jiu-Jitsu",
    position: "center",
  },
  {
    id: "boxe",
    number: "03",
    name: "BOXE",
    kicker: "Precisão, defesa e movimento",
    description:
      "Base, coordenação e repetição com propósito. O Boxe trabalha golpes, deslocamentos e defesa em uma prática que desafia corpo e mente a cada round.",
    image: boxeImage,
    alt: "Atleta com luvas de Boxe em estúdio da Escola de Lutas Meu Treino Diário",
    position: "top",
  },
] as const;

export const kids = {
  image: kidsImage,
  title: "DISCIPLINA QUE VAI ALÉM DO TATAME.",
  description:
    "Nas aulas infantis, a luta é caminho para aprender respeito, confiança e convivência. Um processo conduzido com acompanhamento responsável, no qual cada conquista começa pela segurança e pelo desenvolvimento de cada criança.",
};

export const storyTimeline = [
  {
    date: null,
    title: "COMUNIDADE",
    text: "O tatame como ponto de encontro: pessoas que treinam, aprendem e constroem confiança em conjunto.",
  },
  {
    date: null,
    title: "TROCA DE CONHECIMENTO",
    text: "Espaço reservado para documentar seminários e encontros técnicos da escola, com registros e informações verificadas.",
  },
  {
    date: null,
    title: "GRADUAÇÕES",
    text: "Cada graduação merece ser lembrada pelo percurso. Datas e conquistas serão incluídas após confirmação do acervo da escola.",
  },
  {
    date: null,
    title: "EVENTOS E CAMPEONATOS",
    text: "Uma linha do tempo preparada para receber participações, registros coletivos e resultados devidamente comprovados.",
  },
] as const;

export const professor = {
  image: professorImage,
  name: "JEFFERSON LIU",
  role: "PROFESSOR · ESCOLA DE LUTAS MEU TREINO DIÁRIO",
  intro: "EXPERIÊNCIA QUE SE COMPARTILHA. ENSINO QUE APROXIMA.",
  // Texto editorial provisório: não contém títulos, faixas, datas ou resultados não verificados.
  bio: "Jefferson Liu é um pilar importante da história e da credibilidade da Meu Treino Diário. Esta biografia é provisória e será substituída por um relato completo sobre sua trajetória nas artes marciais, sua experiência de ensino e sua atuação junto à comunidade, sempre com informações verificadas.",
};

export const galleryItems = [
  {
    id: "treino-01",
    image: heroImage,
    alt: "Combate de Muay Thai em ringue com troca de chutes altos",
    title: "Combate e ritmo",
    category: "TREINO",
    ratio: "wide",
  },
  {
    id: "comunidade-01",
    image: communityImage,
    alt: "Professor e atleta celebrando conquista com medalha na academia",
    title: "Comunidade e conquistas",
    category: "COMUNIDADE",
    ratio: "standard",
  },
  {
    id: "conquistas-01",
    image: conquistasImage,
    alt: "Professor com atletas exibindo medalhas em campeonato",
    title: "Campeonatos e medalhas",
    category: "CONQUISTAS",
    ratio: "tall",
  },
  {
    id: "boxe-01",
    image: boxeImage,
    alt: "Atleta com luvas de Boxe em sessão de estúdio",
    title: "Preparação para o round",
    category: "BOXE",
    ratio: "standard",
  },
  {
    id: "muay-thai-01",
    image: muayThaiImage,
    alt: "Atleta executando chute alto de Muay Thai",
    title: "Ritmo e movimento",
    category: "MUAY THAI",
    ratio: "tall",
  },
  {
    id: "combate-01",
    image: combateOneImage,
    alt: "Retrato em preto e branco de atleta no octógono",
    title: "Foco antes da luta",
    category: "COMBATE",
    ratio: "standard",
  },
  {
    id: "combate-02",
    image: combateTwoImage,
    alt: "Atleta visto de costas no octógono em preto e branco",
    title: "Presença no cage",
    category: "COMBATE",
    ratio: "wide",
  },
] as const;

export const seo = {
  title: "Escola de Lutas Meu Treino Diário | Itabira - MG",
  description:
    "Escola de lutas em Itabira, MG, com Muay Thai, Jiu-Jitsu e Boxe. Conheça a Meu Treino Diário, as aulas infantis e a nova localização.",
} as const;
