import {
  Award,
  Bell,
  Calendar,
  Images,
  LayoutDashboard,
  MessageSquare,
  Settings,
} from "lucide-react";

export const DEMO_SECTIONS = [
  "dashboard",
  "avisos",
  "popup",
  "eventos",
  "galeria",
  "graduacoes",
  "configuracoes",
] as const;

export type DemoSectionId = (typeof DEMO_SECTIONS)[number];

export function isValidDemoSection(value: unknown): value is DemoSectionId {
  return typeof value === "string" && (DEMO_SECTIONS as readonly string[]).includes(value);
}

export const SECTION_META: Record<
  DemoSectionId,
  { label: string; description: string; icon: typeof LayoutDashboard }
> = {
  dashboard: {
    label: "Dashboard",
    description: "Visão geral dos conteúdos demonstrativos da academia.",
    icon: LayoutDashboard,
  },
  avisos: {
    label: "Avisos",
    description: "Comunicados e recados rápidos para alunos e responsáveis.",
    icon: Bell,
  },
  popup: {
    label: "Popup",
    description: "Criador de aviso em destaque com pré-visualização.",
    icon: MessageSquare,
  },
  eventos: {
    label: "Eventos",
    description: "Agenda de seminários, aulões e campeonatos.",
    icon: Calendar,
  },
  galeria: {
    label: "Galeria de fotos",
    description: "Acervo de imagens armazenadas localmente no navegador.",
    icon: Images,
  },
  graduacoes: {
    label: "Graduações",
    description: "Registro demonstrativo de faixas e evoluções.",
    icon: Award,
  },
  configuracoes: {
    label: "Configurações",
    description: "Informações institucionais e preferências da demonstração.",
    icon: Settings,
  },
};
