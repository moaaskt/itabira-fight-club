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
import type { DemoGraduation, DemoPanelState } from "@/lib/demo-panel-storage";

type GraduationsModuleProps = {
  state: DemoPanelState;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
};

const MODALITIES = ["Jiu-Jitsu Adulto", "Jiu-Jitsu Kids", "Muay Thai", "Boxe"];

export function GraduationsModule({ state, onUpdateState }: GraduationsModuleProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DemoGraduation | null>(null);

  const [modality, setModality] = useState("Jiu-Jitsu Adulto");
  const [rank, setRank] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const openCreate = () => {
    setEditingId(null);
    setModality("Jiu-Jitsu Adulto");
    setRank("");
    setDate(new Date().toISOString().slice(0, 10));
    setDescription("");
    setDialogOpen(true);
  };

  const openEdit = (grad: DemoGraduation) => {
    setEditingId(grad.id);
    setModality(grad.modality);
    setRank(grad.rank);
    setDate(grad.date);
    setDescription(grad.description || "");
    setDialogOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRank = rank.trim();
    const cleanDescription = description.trim();
    if (!cleanRank || !cleanDescription || !date) {
      toast.error("Preencha graduação/faixa, data e descrição.");
      return;
    }

    const saved = onUpdateState((prev) => {
      if (editingId) {
        return {
          ...prev,
          graduations: prev.graduations.map((item) =>
            item.id === editingId
              ? { ...item, modality, rank: cleanRank, date, description: cleanDescription }
              : item,
          ),
        };
      }
      const newGrad: DemoGraduation = {
        id: `grad-${Date.now()}`,
        modality,
        rank: cleanRank,
        date,
        description: cleanDescription,
      };
      return { ...prev, graduations: [newGrad, ...prev.graduations] };
    });

    if (!saved) {
      toast.error("Erro ao salvar graduação no armazenamento local.");
      return;
    }

    toast.success(editingId ? "Graduação atualizada." : "Graduação registrada.");
    setDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.id;
    const saved = onUpdateState((prev) => ({
      ...prev,
      graduations: prev.graduations.filter((item) => item.id !== targetId),
    }));
    setDeleteTarget(null);
    if (saved) toast.success("Graduação excluída.");
    else toast.error("Erro ao excluir graduação.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            EVOLUÇÃO E FAIXAS
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Registros fictícios de graduações por modalidade, sem dados pessoais de alunos.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="mr-2 size-4" aria-hidden="true" />
          Nova graduação
        </Button>
      </div>

      {state.graduations.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Nenhuma graduação registrada</CardTitle>
            <CardDescription>
              Adicione um registro demonstrativo de graduação ou faixa.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4">
          {state.graduations.map((grad) => (
            <Card key={grad.id}>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{grad.modality}</Badge>
                    <span className="text-xs text-muted-foreground">{grad.date}</span>
                  </div>
                  <CardTitle className="text-base font-semibold">{grad.rank}</CardTitle>
                </div>

                <div className="flex items-center gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => openEdit(grad)}>
                    <Pencil className="mr-1.5 size-3.5" aria-hidden="true" />
                    Editar
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setDeleteTarget(grad)}
                  >
                    <Trash2 className="mr-1.5 size-3.5 text-primary" aria-hidden="true" />
                    Excluir
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{grad.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              {editingId ? "Editar graduação" : "Nova graduação"}
            </DialogTitle>
            <DialogDescription>
              Utilize apenas exemplos fictícios, sem nomes ou dados pessoais.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="grad-modality">Modalidade</Label>
              <Select value={modality} onValueChange={setModality}>
                <SelectTrigger id="grad-modality">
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

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="grad-rank">Graduação / Faixa</Label>
                <Input
                  id="grad-rank"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  placeholder="Ex.: Faixa Azul / Ponta Branca"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="grad-date">Data</Label>
                <Input
                  id="grad-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="grad-description">Descrição</Label>
              <Textarea
                id="grad-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Critérios técnicos ou observação da avaliação..."
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar graduação</Button>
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
            <AlertDialogTitle>Excluir graduação?</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o registro &ldquo;{deleteTarget?.rank}&rdquo;?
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
