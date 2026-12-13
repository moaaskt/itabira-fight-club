import { LogOut, Moon, Sun } from "lucide-react";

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
import { GalleryModule } from "./modules/GalleryModule";
import { GraduationsModule } from "./modules/GraduationsModule";
import { NoticesModule } from "./modules/NoticesModule";
import { PopupBuilderModule } from "./modules/PopupBuilderModule";
import { SettingsModule } from "./modules/SettingsModule";

type DemoSidebarLayoutProps = {
  activeSection: DemoSectionId;
  state: DemoPanelState;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onSelectSection: (section: DemoSectionId) => void;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
  onExitDemo: () => void;
};

export function DemoSidebarLayout({
  activeSection,
  state,
  theme,
  onToggleTheme,
  onSelectSection,
  onUpdateState,
  onExitDemo,
}: DemoSidebarLayoutProps) {
  const currentMeta = SECTION_META[activeSection];
  const themeClass = theme === "light" ? "crm-theme-light" : "crm-theme-dark";

  const renderSection = () => {
    switch (activeSection) {
      case "dashboard":
        return <DashboardModule state={state} />;
      case "avisos":
        return <NoticesModule state={state} onUpdateState={onUpdateState} />;
      case "popup":
        return <PopupBuilderModule state={state} onUpdateState={onUpdateState} />;
      case "eventos":
        return <EventsModule state={state} onUpdateState={onUpdateState} />;
      case "galeria":
        return <GalleryModule state={state} onUpdateState={onUpdateState} />;
      case "graduacoes":
        return <GraduationsModule state={state} onUpdateState={onUpdateState} />;
      case "configuracoes":
        return <SettingsModule state={state} onUpdateState={onUpdateState} />;
      default:
        return (
          <Card className="border-border bg-card">
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Módulo em preparação
              </p>
              <CardTitle className="text-lg font-semibold">{currentMeta.label}</CardTitle>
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
    <div className={`${themeClass} min-h-screen bg-background font-sans text-foreground`}>
      <SidebarProvider>
        <Sidebar variant="inset" className="border-r border-border bg-sidebar">
          <SidebarHeader className="border-b border-border px-4 py-3.5">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-10 md:h-10" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-sidebar-foreground">
                  Meu Treino Diário
                </p>
                <p className="text-xs font-medium text-primary">Painel CRM · Demo</p>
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
                          className="group/nav border-l-2 border-transparent transition-colors duration-200 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-primary data-[active=true]:border-primary data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-foreground"
                        >
                          <Icon
                            className={`size-4 transition-colors duration-200 ${
                              isActive
                                ? "text-primary"
                                : "text-muted-foreground group-hover/nav:text-foreground"
                            }`}
                            aria-hidden="true"
                          />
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
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card/60 px-4 backdrop-blur-sm md:px-6">
            <div className="flex items-center gap-3">
              <SidebarTrigger />
              <Separator orientation="vertical" className="h-5" />
              <h1 className="text-base font-semibold tracking-tight md:text-lg">
                {currentMeta.label}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className="hidden border-primary/40 text-primary sm:inline-flex"
              >
                Modo Demonstração
              </Badge>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={onToggleTheme}
                aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
                title={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
                className="size-8"
              >
                {theme === "dark" ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )}
              </Button>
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

        <Toaster richColors theme={theme} position="bottom-right" />
      </SidebarProvider>
    </div>
  );
}
