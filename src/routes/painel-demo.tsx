import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { DemoLogin } from "@/components/painel-demo/DemoLogin";
import { DemoSidebarLayout } from "@/components/painel-demo/DemoSidebarLayout";
import { isValidDemoSection, type DemoSectionId } from "@/components/painel-demo/demo-sections";
import {
  createInitialDemoState,
  loadDemoPanelState,
  saveDemoPanelState,
  type DemoPanelState,
} from "@/lib/demo-panel-storage";

const DEMO_THEME_STORAGE_KEY = "mtd_painel_demo_theme_v1";
export type DemoTheme = "dark" | "light";

function loadDemoTheme(): DemoTheme {
  if (typeof window === "undefined") return "dark";
  try {
    const raw = window.localStorage.getItem(DEMO_THEME_STORAGE_KEY);
    return raw === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

type PainelDemoSearch = {
  secao: DemoSectionId;
};

export const Route = createFileRoute("/painel-demo")({
  validateSearch: (search: Record<string, unknown>): PainelDemoSearch => ({
    secao: isValidDemoSection(search["secao"]) ? search["secao"] : "dashboard",
  }),
  component: PainelDemoPage,
  head: () => ({
    meta: [
      { title: "Painel Demonstrativo | Meu Treino Diário" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function PainelDemoPage() {
  const { secao } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<DemoPanelState>(() => createInitialDemoState());
  const [theme, setTheme] = useState<DemoTheme>("dark");

  useEffect(() => {
    setState(loadDemoPanelState());
    setTheme(loadDemoTheme());
    setHydrated(true);
  }, []);

  // Garante que Portals (Dialog, AlertDialog, Select, Sheet) no document.body
  // herdem os tokens do tema ativo somente enquanto /painel-demo estiver montado.
  useEffect(() => {
    if (!hydrated || typeof document === "undefined") return;
    document.body.classList.toggle("crm-theme-light", theme === "light");
    document.body.classList.toggle("crm-theme-dark", theme === "dark");
    return () => {
      document.body.classList.remove("crm-theme-light", "crm-theme-dark");
    };
  }, [hydrated, theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => {
      const next: DemoTheme = prev === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(DEMO_THEME_STORAGE_KEY, next);
      } catch {
        // Ignora falha de escrita em modo privado
      }
      return next;
    });
  };

  const handleEnterDemo = () => {
    setState((prev) => {
      const next = { ...prev, demoAuthenticated: true };
      saveDemoPanelState(next);
      return next;
    });
  };

  const handleExitDemo = () => {
    setState((prev) => {
      const next = { ...prev, demoAuthenticated: false };
      saveDemoPanelState(next);
      return next;
    });
  };

  const handleSelectSection = (nextSection: DemoSectionId) => {
    navigate({
      search: { secao: nextSection },
    });
  };

  const handleUpdateState = (updater: (prev: DemoPanelState) => DemoPanelState): boolean => {
    let ok = true;
    setState((prev) => {
      const next = updater(prev);
      ok = saveDemoPanelState(next);
      return next;
    });
    return ok;
  };

  if (!hydrated) {
    return (
      <main className="crm-theme-dark flex min-h-screen items-center justify-center bg-background px-6 font-sans text-foreground">
        <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
          Carregando painel demonstrativo...
        </p>
      </main>
    );
  }

  if (!state.demoAuthenticated) {
    return <DemoLogin theme={theme} onEnterDemo={handleEnterDemo} />;
  }

  return (
    <DemoSidebarLayout
      activeSection={secao}
      state={state}
      theme={theme}
      onToggleTheme={handleToggleTheme}
      onSelectSection={handleSelectSection}
      onUpdateState={handleUpdateState}
      onExitDemo={handleExitDemo}
    />
  );
}
