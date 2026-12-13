import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { DemoEvent, DemoEventStatus, DemoPanelState } from "@/lib/demo-panel-storage";

type EventsModuleProps = {
  state: DemoPanelState;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
};

const MODALITIES = ["Muay Thai", "Jiu-Jitsu Adulto", "Jiu-Jitsu Kids", "Boxe", "Geral"];
const EVENT_STATUSES: DemoEventStatus[] = ["Planejado", "Confirmado", "Concluído"];

export function EventsModule({ state, onUpdateState }: EventsModuleProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DemoEvent | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [modality, setModality] = useState("Muay Thai");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState<DemoEventStatus>("Planejado");

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setModality("Muay Thai");
    setDate(new Date().toISOString().slice(0, 10));
    setStatus("Planejado");
    setDialogOpen(true);
  };

  const openEdit = (eventItem: DemoEvent) => {
    setEditingId(eventItem.id);
    setTitle(eventItem.title);
    setDescription(eventItem.description);
    setModality(eventItem.modality || "Geral");
    setDate(eventItem.date);
    setStatus(eventItem.status || "Planejado");
    setDialogOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();
    if (!cleanTitle || !cleanDescription || !date) {
      toast.error("Preencha nome, data e descrição do evento.");
      return;
    }

    const saved = onUpdateState((prev) => {
      if (editingId) {
        return {
          ...prev,
          events: prev.events.map((item) =>
            item.id === editingId
              ? {
                  ...item,
                  title: cleanTitle,
                  description: cleanDescription,
                  modality,
                  date,
                  status,
                }
              : item,
          ),
        };
      }
      const newEvent: DemoEvent = {
        id: `event-${Date.now()}`,
        title: cleanTitle,
        description: cleanDescription,
        modality,
        date,
        status,
        location: prev.settings.addressDisplay,
      };
      return { ...prev, events: [newEvent, ...prev.events] };
    });

    if (!saved) {
      toast.error("Erro ao salvar evento no armazenamento local.");
      return;
    }

    toast.success(editingId ? "Evento atualizado." : "Evento cadastrado.");
    setDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.id;
    const saved = onUpdateState((prev) => ({
      ...prev,
      events: prev.events.filter((item) => item.id !== targetId),
    }));
    setDeleteTarget(null);
    if (saved) toast.success("Evento excluído.");
    else toast.error("Erro ao excluir evento.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="technical-label text-primary">AGENDA DA ESCOLA</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Cadastre seminários, aulões e campeonatos demonstrativos.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="mr-2 size-4" aria-hidden="true" />
          Novo evento
        </Button>
      </div>

      {state.events.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-xl uppercase">
              Nenhum evento cadastrado
            </CardTitle>
            <CardDescription>
              Adicione um evento para montar a agenda demonstrativa.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4">
          {state.events.map((eventItem) => (
            <Card key={eventItem.id}>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{eventItem.modality || "Geral"}</Badge>
                    <Badge variant={eventItem.status === "Confirmado" ? "default" : "secondary"}>
                      {eventItem.status || "Planejado"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{eventItem.date}</span>
                  </div>
                  <CardTitle className="font-display text-xl uppercase">
                    {eventItem.title}
                  </CardTitle>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(eventItem)}
                  >
                    <Pencil className="mr-1.5 size-3.5" aria-hidden="true" />
                    Editar
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setDeleteTarget(eventItem)}
                  >
                    <Trash2 className="mr-1.5 size-3.5 text-primary" aria-hidden="true" />
                    Excluir
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{eventItem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl uppercase">
              {editingId ? "Editar evento" : "Novo evento"}
            </DialogTitle>
            <DialogDescription>
              Registro local demonstrativo para a agenda da escola.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="event-title">Nome do evento</Label>
              <Input
                id="event-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Aulão aberto de sábado"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="event-modality">Modalidade</Label>
                <Select value={modality} onValueChange={setModality}>
                  <SelectTrigger id="event-modality">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MODALITIES.map((mod) => (
                      <SelectItem key={mod} value={mod}>
                        {mod}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="event-status">Status</Label>
                <Select value={status} onValueChange={(v) => setStatus(v as DemoEventStatus)}>
                  <SelectTrigger id="event-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {EVENT_STATUSES.map((st) => (
                      <SelectItem key={st} value={st}>
                        {st}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-date">Data</Label>
              <Input
                id="event-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-description">Descrição</Label>
              <Textarea
                id="event-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detalhes do evento..."
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar evento</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir evento?</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir &ldquo;{deleteTarget?.title}&rdquo;?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete}>Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
