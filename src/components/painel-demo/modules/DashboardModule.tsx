import { Award, Bell, Calendar, MessageSquare } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { DemoPanelState } from "@/lib/demo-panel-storage";

type DashboardModuleProps = {
  state: DemoPanelState;
};

export function DashboardModule({ state }: DashboardModuleProps) {
  const activeNotices = state.notices.filter((n) => n.active).length;

  const recentActivities = [
    ...state.notices.map((n) => ({
      id: n.id,
      type: "Aviso",
      title: n.title,
      meta: n.active ? "Ativo" : "Inativo",
      date: n.createdAt,
    })),
    ...state.events.map((e) => ({
      id: e.id,
      type: "Evento",
      title: e.title,
      meta: e.status ?? "Planejado",
      date: e.date,
    })),
    ...state.graduations.map((g) => ({
      id: g.id,
      type: "Graduação",
      title: `${g.modality} · ${g.rank}`,
      meta: "Registro",
      date: g.date,
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          RESUMO DEMONSTRATIVO
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Indicadores calculados em tempo real a partir dos dados salvos no navegador.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Avisos ativos</CardDescription>
            <Bell className="size-4 text-primary" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums tracking-tight">{activeNotices}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              de {state.notices.length} cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Eventos na agenda</CardDescription>
            <Calendar className="size-4 text-primary" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums tracking-tight">{state.events.length}</p>
            <p className="mt-1 text-xs text-muted-foreground">registros salvos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Graduações</CardDescription>
            <Award className="size-4 text-primary" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums tracking-tight">
              {state.graduations.length}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">registros de faixa</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Popup de destaque</CardDescription>
            <MessageSquare className="size-4 text-primary" aria-hidden="true" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums tracking-tight">
              {state.popup.enabled ? "ATIVO" : "INATIVO"}
            </p>
            <p className="mt-1 truncate text-xs text-muted-foreground">{state.popup.title}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Atividades recentes</CardTitle>
            <CardDescription>Últimos registros salvos nos módulos de conteúdo.</CardDescription>
          </CardHeader>
          <CardContent>
            {recentActivities.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhuma atividade registrada ainda.</p>
            ) : (
              <ul className="divide-y divide-border">
                {recentActivities.map((item) => (
                  <li
                    key={`${item.type}-${item.id}`}
                    className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.type} · {item.date}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0">
                      {item.meta}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Resumo da academia</CardTitle>
            <CardDescription>Dados institucionais configurados na demonstração.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Escola</p>
              <p className="font-medium text-foreground">{state.settings.schoolName}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Endereço</p>
              <p className="text-muted-foreground">{state.settings.addressDisplay}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Frase institucional
              </p>
              <p className="text-muted-foreground">
                &ldquo;{state.settings.highlightMessage}&rdquo;
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
