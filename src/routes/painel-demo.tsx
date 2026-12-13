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

  useEffect(() => {
    setState(loadDemoPanelState());
    setHydrated(true);
  }, []);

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
      <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
        <p className="technical-label text-muted-foreground">CARREGANDO PAINEL DEMONSTRATIVO...</p>
      </main>
    );
  }

  if (!state.demoAuthenticated) {
    return <DemoLogin onEnterDemo={handleEnterDemo} />;
  }

  return (
    <DemoSidebarLayout
      activeSection={secao}
      state={state}
      onSelectSection={handleSelectSection}
      onUpdateState={handleUpdateState}
      onExitDemo={handleExitDemo}
    />
  );
}
