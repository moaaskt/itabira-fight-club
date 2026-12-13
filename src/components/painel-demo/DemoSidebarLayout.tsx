import { LogOut } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import type { DemoPanelState } from "@/lib/demo-panel-storage";

import { DEMO_SECTIONS, SECTION_META, type DemoSectionId } from "./demo-sections";
import { DashboardModule } from "./modules/DashboardModule";
import { EventsModule } from "./modules/EventsModule";
import { GraduationsModule } from "./modules/GraduationsModule";
import { NoticesModule } from "./modules/NoticesModule";

type DemoSidebarLayoutProps = {
  activeSection: DemoSectionId;
  state: DemoPanelState;
  onSelectSection: (section: DemoSectionId) => void;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
  onExitDemo: () => void;
};

export function DemoSidebarLayout({
  activeSection,
  state,
  onSelectSection,
  onUpdateState,
  onExitDemo,
}: DemoSidebarLayoutProps) {
  const currentMeta = SECTION_META[activeSection];

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardModule state={state} />;
      case "avisos":
        return <NoticesModule state={state} onUpdateState={onUpdateState} />;
      case "eventos":
        return <EventsModule state={state} onUpdateState={onUpdateState} />;
      case "graduacoes":
        return <GraduationsModule state={state} onUpdateState={onUpdateState} />;
      default:
        return (
          <Card className="border-border bg-card">
            <CardHeader>
              <p className="technical-label text-primary">MÓDULO EM PREPARAÇÃO</p>
              <CardTitle className="font-display text-2xl uppercase">{currentMeta.label}</CardTitle>
              <CardDescription>{currentMeta.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Este módulo será implementado nas próximas etapas (3B/3C).
              </p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <SidebarProvider>
      <Sidebar variant="inset" className="border-r border-border bg-ink">
        <SidebarHeader className="border-b border-border px-4 py-4">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-10 md:h-10" />
            <div className="min-w-0">
              <p className="truncate font-display text-sm uppercase tracking-wider text-foreground">
                Meu Treino Diário
              </p>
              <p className="text-[0.68rem] uppercase tracking-[0.16em] text-primary">Painel Demo</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Gestão do Site</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {DEMO_SECTIONS.map((sectionId) => {
                  const meta = SECTION_META[sectionId];
                  const Icon = meta.icon;
                  const isActive = activeSection === sectionId;
                  return (
                    <SidebarMenuItem key={sectionId}>
                      <SidebarMenuButton
                        isActive={isActive}
                        onClick={() => onSelectSection(sectionId)}
                        tooltip={meta.label}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                        <span>{meta.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-border p-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onExitDemo}
            className="w-full justify-start"
          >
            <LogOut className="mr-2 size-4" aria-hidden="true" />
            Sair da demonstração
          </Button>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="bg-background text-foreground">
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border px-4 md:px-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <h1 className="font-display text-xl uppercase tracking-wide md:text-2xl">
              {currentMeta.label}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="border-primary/40 text-primary">
              Modo Demonstração
            </Badge>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onExitDemo}
              className="hidden sm:inline-flex"
            >
              <LogOut className="mr-1.5 size-4" aria-hidden="true" />
              Sair
            </Button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-6">{renderSection()}</div>
      </SidebarInset>

      <Toaster richColors position="bottom-right" />
    </SidebarProvider>
  );
}
