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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import type { DemoNotice, DemoPanelState } from "@/lib/demo-panel-storage";

type NoticesModuleProps = {
  state: DemoPanelState;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
};

const NOTICE_CATEGORIES = ["Geral", "Horários", "Infantil", "Eventos", "Comunicado"];

export function NoticesModule({ state, onUpdateState }: NoticesModuleProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DemoNotice | null>(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Geral");
  const [active, setActive] = useState(true);

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setCategory("Geral");
    setActive(true);
    setDialogOpen(true);
  };

  const openEdit = (notice: DemoNotice) => {
    setEditingId(notice.id);
    setTitle(notice.title);
    setContent(notice.content);
    setCategory(notice.category || "Geral");
    setActive(notice.active);
    setDialogOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) {
      toast.error("Preencha o título e a descrição do aviso.");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const saved = onUpdateState((prev) => {
      if (editingId) {
        return {
          ...prev,
          notices: prev.notices.map((item) =>
            item.id === editingId
              ? { ...item, title: cleanTitle, content: cleanContent, category, active }
              : item,
          ),
        };
      }
      const newItem: DemoNotice = {
        id: `notice-${Date.now()}`,
        title: cleanTitle,
        content: cleanContent,
        category,
        active,
        createdAt: today,
      };
      return { ...prev, notices: [newItem, ...prev.notices] };
    });

    if (!saved) {
      toast.error("Não foi possível salvar no armazenamento local.");
      return;
    }

    toast.success(editingId ? "Aviso atualizado." : "Aviso criado.");
    setDialogOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const targetId = deleteTarget.id;
    const saved = onUpdateState((prev) => ({
      ...prev,
      notices: prev.notices.filter((item) => item.id !== targetId),
    }));
    setDeleteTarget(null);
    if (saved) toast.success("Aviso excluído.");
    else toast.error("Erro ao excluir aviso.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="technical-label text-primary">COMUNICADOS</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Gerencie avisos exibidos para alunos e responsáveis.
          </p>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="mr-2 size-4" aria-hidden="true" />
          Novo aviso
        </Button>
      </div>

      {state.notices.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="font-display text-xl uppercase">
              Nenhum aviso cadastrado
            </CardTitle>
            <CardDescription>
              Clique em &ldquo;Novo aviso&rdquo; para criar o primeiro comunicado.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4">
          {state.notices.map((notice) => (
            <Card key={notice.id}>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{notice.category || "Geral"}</Badge>
                    <Badge variant={notice.active ? "default" : "secondary"}>
                      {notice.active ? "Ativo" : "Inativo"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{notice.createdAt}</span>
                  </div>
                  <CardTitle className="font-display text-xl uppercase">{notice.title}</CardTitle>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openEdit(notice)}
                  >
                    <Pencil className="mr-1.5 size-3.5" aria-hidden="true" />
                    Editar
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setDeleteTarget(notice)}
                  >
                    <Trash2 className="mr-1.5 size-3.5 text-primary" aria-hidden="true" />
                    Excluir
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{notice.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display text-2xl uppercase">
              {editingId ? "Editar aviso" : "Novo aviso"}
            </DialogTitle>
            <DialogDescription>
              Os dados ficam salvos localmente apenas neste navegador.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="notice-title">Título</Label>
              <Input
                id="notice-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: Alteração de horário no feriado"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notice-category">Categoria</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="notice-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {NOTICE_CATEGORIES.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notice-content">Descrição</Label>
              <Textarea
                id="notice-content"
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escreva o comunicado..."
              />
            </div>

            <div className="flex items-center justify-between rounded-md border border-border p-3">
              <Label htmlFor="notice-active" className="cursor-pointer">
                Aviso ativo
              </Label>
              <Switch id="notice-active" checked={active} onCheckedChange={setActive} />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar aviso</Button>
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
            <AlertDialogTitle>Excluir aviso?</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir &ldquo;{deleteTarget?.title}&rdquo;? Esta ação não pode
              ser desfeita.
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
