export const DEMO_STORAGE_KEY = "mtd_painel_demo_v1";
export const DEMO_STORAGE_VERSION = 1;

const IDB_NAME = "mtd_painel_demo_media_v1";
const IDB_VERSION = 1;
const IDB_STORE = "images";

export type DemoNotice = {
  id: string;
  title: string;
  content: string;
  category: string;
  active: boolean;
  createdAt: string;
};

export type DemoPopupPosition = "center" | "bottom-right";
export type DemoPopupStyle = "card" | "banner";
export type DemoPopupImageAspectRatio = "16:9" | "4:3" | "1:1" | "4:5";
export type DemoPopupImageFit = "contain" | "cover";
export type DemoPopupImagePosition = "center" | "top" | "bottom";

export type DemoPopupConfig = {
  enabled: boolean;
  title: string;
  message: string;
  ctaLabel: string;
  ctaUrl: string;
  accentColor: string;
  position: DemoPopupPosition;
  styleVariant: DemoPopupStyle;
  startDate: string;
  endDate: string;
  imageId: string | null;
  imageAspectRatio: DemoPopupImageAspectRatio;
  imageFit: DemoPopupImageFit;
  imagePosition: DemoPopupImagePosition;
};

export type DemoEventStatus = "Planejado" | "Confirmado" | "Concluído";

export type DemoEvent = {
  id: string;
  title: string;
  date: string;
  modality: string;
  status: DemoEventStatus;
  location: string;
  description: string;
};

export const DEMO_GALLERY_CATEGORIES = [
  "Inauguração",
  "Reinauguração",
  "Graduação",
  "Campeonato",
  "Outros",
] as const;

export type DemoGalleryCategory = (typeof DEMO_GALLERY_CATEGORIES)[number];

export type DemoGalleryAlbum = {
  id: string;
  name: string;
  description: string;
  category: DemoGalleryCategory;
  eventDate: string;
  imageIds: string[];
  createdAt: string;
};

export type DemoGraduation = {
  id: string;
  modality: string;
  rank: string;
  date: string;
  description: string;
};

export type DemoSettings = {
  schoolName: string;
  phoneDisplay: string;
  whatsappDisplay: string;
  addressDisplay: string;
  highlightMessage: string;
  preferences: {
    defaultSection: string;
    showRecentActivity: boolean;
  };
};

export type DemoPanelState = {
  version: number;
  demoAuthenticated: boolean;
  notices: DemoNotice[];
  popup: DemoPopupConfig;
  events: DemoEvent[];
  gallery: DemoGalleryAlbum[];
  graduations: DemoGraduation[];
  settings: DemoSettings;
};

export function createInitialDemoState(): DemoPanelState {
  return {
    version: DEMO_STORAGE_VERSION,
    demoAuthenticated: false,
    notices: [
      {
        id: "notice-1",
        title: "Horário de Muay Thai Feminino",
        content:
          "Turmas ativas às terças e quintas (07:00 e 19:00), segundas e quartas (18:30) e sábados (08:00).",
        category: "Horários",
        active: true,
        createdAt: "2026-12-01",
      },
      {
        id: "notice-2",
        title: "Treino de Jiu-Jitsu Kids",
        content:
          "Lembrete para os responsáveis: chegar com 10 minutos de antecedência às terças e quintas (18:00).",
        category: "Infantil",
        active: true,
        createdAt: "2026-12-05",
      },
    ],
    popup: {
      enabled: false,
      title: "Aulão de Sábado",
      message:
        "Participe do próximo treino aberto na Meu Treino Diário. Consulte a equipe para confirmar sua vaga.",
      ctaLabel: "Falar com a equipe",
      ctaUrl: "#horarios",
      accentColor: "#E3262E",
      position: "center",
      styleVariant: "card",
      startDate: "",
      endDate: "",
      imageId: null,
      imageAspectRatio: "16:9",
      imageFit: "contain",
      imagePosition: "center",
    },
    events: [
      {
        id: "event-1",
        title: "Seminário Técnico de Muay Thai (Exemplo)",
        date: "2026-12-20",
        modality: "Muay Thai",
        status: "Planejado",
        location: "Rua Sergipe, 131 · Bairro Amazonas",
        description:
          "Registro demonstrativo de seminário interno para organização do calendário da academia.",
      },
    ],
    gallery: [],
    graduations: [
      {
        id: "grad-1",
        modality: "Jiu-Jitsu Adulto",
        rank: "Faixa Azul",
        date: "2026-11-15",
        description:
          "Avaliação técnica de fundamentos, passagens de guarda e defesa pessoal no tatame.",
      },
    ],
    settings: {
      schoolName: "Escola de Lutas Meu Treino Diário",
      phoneDisplay: "(31) 3000-0000 (Demonstração)",
      whatsappDisplay: "(31) 90000-0000 (Demonstração)",
      addressDisplay: "Rua Sergipe, 131, Bairro Amazonas, Itabira - MG",
      highlightMessage: "Venha fazer parte do nosso time.",
      preferences: {
        defaultSection: "dashboard",
        showRecentActivity: true,
      },
    },
  };
}

export function loadDemoPanelState(): DemoPanelState {
  if (typeof window === "undefined") {
    return createInitialDemoState();
  }
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) return createInitialDemoState();
    const parsed = JSON.parse(raw) as Partial<DemoPanelState>;
    if (!parsed || parsed.version !== DEMO_STORAGE_VERSION) {
      return createInitialDemoState();
    }
    const defaults = createInitialDemoState();
    const rawPopup: Partial<DemoPopupConfig> = parsed.popup ?? {};
    const validAspectRatios: readonly DemoPopupImageAspectRatio[] = ["16:9", "4:3", "1:1", "4:5"];
    const validFits: readonly DemoPopupImageFit[] = ["contain", "cover"];
    const validPositions: readonly DemoPopupImagePosition[] = ["center", "top", "bottom"];

    const normalizedPopup: DemoPopupConfig = {
      ...defaults.popup,
      ...rawPopup,
      imageAspectRatio: validAspectRatios.includes(
        rawPopup.imageAspectRatio as DemoPopupImageAspectRatio,
      )
        ? (rawPopup.imageAspectRatio as DemoPopupImageAspectRatio)
        : defaults.popup.imageAspectRatio,
      imageFit: validFits.includes(rawPopup.imageFit as DemoPopupImageFit)
        ? (rawPopup.imageFit as DemoPopupImageFit)
        : defaults.popup.imageFit,
      imagePosition: validPositions.includes(rawPopup.imagePosition as DemoPopupImagePosition)
        ? (rawPopup.imagePosition as DemoPopupImagePosition)
        : defaults.popup.imagePosition,
    };

    return {
      ...defaults,
      ...parsed,
      gallery: Array.isArray(parsed.gallery)
        ? parsed.gallery.filter((album) => album && Array.isArray(album.imageIds))
        : defaults.gallery,
      popup: normalizedPopup,
      settings: {
        ...defaults.settings,
        ...(parsed.settings ?? {}),
        preferences: {
          ...defaults.settings.preferences,
          ...(parsed.settings?.preferences ?? {}),
        },
      },
    };
  } catch {
    return createInitialDemoState();
  }
}

export function saveDemoPanelState(state: DemoPanelState): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetDemoPanelState(): DemoPanelState {
  const initial = createInitialDemoState();
  saveDemoPanelState(initial);
  return initial;
}

function openMediaDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || typeof window.indexedDB === "undefined") {
      reject(new Error("IndexedDB indisponível neste ambiente."));
      return;
    }
    const request = window.indexedDB.open(IDB_NAME, IDB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Erro ao abrir IndexedDB."));
  });
}

export async function saveDemoImage(id: string, blob: Blob): Promise<void> {
  const db = await openMediaDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(blob, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Erro ao salvar imagem no IndexedDB."));
    });
  } finally {
    db.close();
  }
}

export async function getDemoImage(id: string): Promise<Blob | null> {
  const db = await openMediaDatabase();
  try {
    return await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(id);
      req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
      req.onerror = () => reject(req.error ?? new Error("Erro ao ler imagem no IndexedDB."));
    });
  } finally {
    db.close();
  }
}

export async function listDemoImageIds(): Promise<string[]> {
  const db = await openMediaDatabase();
  try {
    return await new Promise<string[]>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).getAllKeys();
      req.onsuccess = () => resolve((req.result as IDBValidKey[]).map(String));
      req.onerror = () => reject(req.error ?? new Error("Erro ao listar imagens no IndexedDB."));
    });
  } finally {
    db.close();
  }
}

export async function deleteDemoImage(id: string): Promise<void> {
  const db = await openMediaDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error("Erro ao excluir imagem no IndexedDB."));
    });
  } finally {
    db.close();
  }
}
