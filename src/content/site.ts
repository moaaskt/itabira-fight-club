import boxeCombateImage from "@/assets/photos/modalities/boxe-combate.webp";
import boxePreparacaoImage from "@/assets/photos/gallery/boxe-preparacao.webp";
import heroImage from "@/assets/photos/hero/hero-combate.webp";
import jiuJitsuImage from "@/assets/photos/modalities/jiu-jitsu-adulto.webp";
import jiuJitsuKidsImage from "@/assets/photos/kids/jiu-jitsu-kids.webp";
import kidsImage from "@/assets/photos/kids/turma-infantil.webp";
import muayThaiImage from "@/assets/photos/modalities/muay-thai.webp";
import professorImage from "@/assets/photos/professor/jefferson-liu.webp";
import communityImage from "@/assets/photos/gallery/comunidade.webp";
import conquistasImage from "@/assets/photos/gallery/conquistas.webp";
import combateOneImage from "@/assets/photos/gallery/combate-01.webp";
import combateTwoImage from "@/assets/photos/gallery/combate-02.webp";
import instrucaoMilitarImage from "@/assets/photos/gallery/instrucao-militar.webp";
import kidsGalleryImage from "@/assets/photos/kids/conquistas-infantil.webp";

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
  { label: "Horários", href: "#horarios" },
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
    name: "JIU-JITSU ADULTO",
    kicker: "Estratégia, controle e evolução",
    description:
      "Técnica e raciocínio se encontram no tatame. O Jiu-Jitsu convida a compreender cada posição, respeitar o parceiro e construir evolução com consistência.",
    image: jiuJitsuImage,
    alt: "Atleta Jefferson Liu com kimono azul e faixa marrom exibindo medalha no pódio de campeonato de Jiu-Jitsu",
    position: "object-[50%_22%]",
  },
  {
    id: "jiu-jitsu-kids",
    number: "03",
    name: "JIU-JITSU KIDS",
    kicker: "Técnica, respeito e disciplina",
    description:
      "Aulas voltadas ao desenvolvimento infantil no tatame, unindo técnica, coordenação, respeito aos colegas e disciplina em um ambiente seguro e acolhedor.",
    image: jiuJitsuKidsImage,
    alt: "Duas crianças competindo em luta de Jiu-Jitsu no tatame sob observação de árbitro",
    position: "object-[45%_52%]",
  },
  {
    id: "boxe",
    number: "04",
    name: "BOXE",
    kicker: "Precisão, defesa e movimento",
    description:
      "Base, coordenação e repetição com propósito. O Boxe trabalha golpes, deslocamentos e defesa em uma prática que desafia corpo e mente a cada round.",
    image: boxeCombateImage,
    alt: "Combate de Boxe em ringue com troca de golpes entre atletas usando luvas vermelhas e azuis",
    position: "object-[center_22%]",
  },
] as const;

export type ScheduleSlot = {
  time: string;
  modality: string;
};

export type ScheduleDayGroup = {
  id: string;
  index: string;
  days: string;
  shortLabel: string;
  slots: readonly ScheduleSlot[];
};

export const schedule = {
  eyebrow: "HORÁRIOS DE TREINAMENTO · ITABIRA MG",
  titleLineOne: "SEU TREINO.",
  titleHighlight: "SEU HORÁRIO.",
  titleLineThree: "SUA EVOLUÇÃO.",
  description:
    "Confira a grade oficial de aulas da Meu Treino Diário. Consulte a equipe para confirmar disponibilidade na turma desejada e agendar sua visita.",
  summaryLabel: "GRADE SEMANAL OFICIAL · SEGUNDA A SÁBADO",
  ctaLabel: "CONSULTAR TURMAS",
  ctaMessage: "Olá! Quero consultar os horários e turmas da Meu Treino Diário.",
  groups: [
    {
      id: "segunda-quarta",
      index: "01",
      days: "SEGUNDA E QUARTA",
      shortLabel: "SEG · QUA",
      slots: [
        { time: "17:30", modality: "Jiu-Jitsu Adulto" },
        { time: "18:30", modality: "Muay Thai Feminino" },
        { time: "19:30", modality: "Boxe" },
      ],
    },
    {
      id: "terca-quinta",
      index: "02",
      days: "TERÇA E QUINTA",
      shortLabel: "TER · QUI",
      slots: [
        { time: "07:00", modality: "Muay Thai Feminino" },
        { time: "10:00", modality: "Jiu-Jitsu Adulto" },
        { time: "18:00", modality: "Jiu-Jitsu Kids" },
        { time: "19:00", modality: "Muay Thai Feminino" },
        { time: "20:00", modality: "Muay Thai Masculino" },
      ],
    },
    {
      id: "sabado",
      index: "03",
      days: "SÁBADO",
      shortLabel: "SÁB",
      slots: [{ time: "08:00", modality: "Muay Thai Feminino" }],
    },
  ] as const satisfies readonly ScheduleDayGroup[],
} as const;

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
  bio: [
    'Com mais de 14 anos de experiência nas artes marciais, Jefferson Almeida, o "Liu" é fundador e professor da Escola de Lutas Meu Treino Diário, referência no ensino de lutas em Itabira (MG).',
    "Sua caminhada começou na capoeira, passou pelo Jiu-Jitsu e se consolidou nos ringues e octógonos do Muay Thai e do MMA. Mais do que formar atletas, Liu usa o esporte como ferramenta de disciplina, saúde e transformação pessoal para crianças, jovens e adultos, além de movimentar o cenário local trazendo campeões mundiais e nacionais para seminários na cidade.",
  ],
  highlights: [
    {
      title: "TRAJETÓRIA NAS ARTES MARCIAIS",
      items: [
        "Mais de 14 anos dedicados ao esporte. Iniciou na capoeira, graduou-se no Jiu-Jitsu e construiu carreira competitiva sólida no Muay Thai e no MMA, representando Itabira em grandes eventos estaduais e nacionais.",
      ],
    },
    {
      title: "EXPERIÊNCIA DE ENSINO",
      items: [
        "Há mais de 6 anos à frente da Meu Treino Diário, ministra aulas de Muay Thai, Boxe, Jiu-Jitsu e defesa pessoal para homens, mulheres e crianças. Organizador de aulões e seminários com campeões mundiais em Itabira.",
      ],
    },
    {
      title: "COMPETIÇÕES E CONQUISTAS",
      items: [
        "• Muay Thai: Vencedor por nocaute no Império Muaythai (BH, 2026) e campeão até 60kg no Legends of Fight (2025).",
        "• Jiu-Jitsu: Campeão Mineiro (2026), Ouro No-Gi no Open Cup Maré Internacional e Bronze no Sul-Americano.",
      ],
    },
  ],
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
    image: boxePreparacaoImage,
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
  {
    id: "infantil-01",
    image: kidsGalleryImage,
    alt: "Professor Jefferson Liu e crianças exibindo medalhas em campeonato de Jiu-Jitsu",
    title: "Conquistas no infantil",
    category: "INFANTIL",
    ratio: "tall",
    strongContrast: true,
  },
  {
    id: "instrucao-militar-01",
    image: instrucaoMilitarImage,
    alt: "Instrução de defesa pessoal ministrada pelo professor Jefferson Liu para a PMMG (12ª RPM / 26º BPM)",
    title: "Instrução Militar",
    category: "DEFESA PESSOAL",
    ratio: "tall",
  },
] as const;

export const seo = {
  siteUrl: "https://meutreinodiario.moadev.com.br",
  title: "Escola de Lutas Meu Treino Diário | Itabira - MG",
  description:
    "Escola de lutas em Itabira - MG com aulas de Muay Thai, Jiu-Jitsu Adulto, Jiu-Jitsu infantil e Boxe. Conheça os horários, o professor Jefferson Liu e a Meu Treino Diário.",
} as const;
