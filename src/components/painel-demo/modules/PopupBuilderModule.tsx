import { useEffect, useRef, useState } from "react";
import { ExternalLink, Eye, ImagePlus, Monitor, Smartphone, Trash2, X } from "lucide-react";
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
import {
  deleteDemoImage,
  getDemoImage,
  saveDemoImage,
  type DemoPanelState,
  type DemoPopupConfig,
  type DemoPopupPosition,
  type DemoPopupStyle,
} from "@/lib/demo-panel-storage";

type PopupBuilderModuleProps = {
  state: DemoPanelState;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
};

const ACCENT_COLORS = [
  { label: "Vermelho MTD", value: "#E3262E" },
  { label: "Âmbar", value: "#D97706" },
  { label: "Esmeralda", value: "#059669" },
  { label: "Azul", value: "#2563EB" },
];

const POPUP_IMAGE_KEY = "popup-cover";
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export function PopupBuilderModule({ state, onUpdateState }: PopupBuilderModuleProps) {
  const [draft, setDraft] = useState<DemoPopupConfig>(() => state.popup);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [confirmRemoveImage, setConfirmRemoveImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(state.popup);
  }, [state.popup]);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

    if (!draft.imageId) {
      setPreviewUrl(null);
      return;
    }

    getDemoImage(draft.imageId)
      .then((blob) => {
        if (!active) return;
        if (!blob) {
          setPreviewUrl(null);
          return;
        }
        objectUrl = URL.createObjectURL(blob);
        setPreviewUrl(objectUrl);
      })
      .catch(() => {
        if (active) setPreviewUrl(null);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [draft.imageId]);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Selecione um arquivo de imagem válido (JPG, PNG ou WebP).");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("A imagem deve ter no máximo 5 MB.");
      return;
    }

    try {
      await saveDemoImage(POPUP_IMAGE_KEY, file);
      setDraft((prev) => ({ ...prev, imageId: POPUP_IMAGE_KEY }));
      toast.success("Imagem salva localmente no IndexedDB.");
    } catch {
      toast.error("Não foi possível salvar a imagem no navegador.");
    }
  };

  const handleConfirmRemoveImage = async () => {
    const idToDelete = draft.imageId;
    setConfirmRemoveImage(false);
    if (idToDelete) {
      try {
        await deleteDemoImage(idToDelete);
      } catch {
        // Ignora erro de remoção caso não exista
      }
    }
    setDraft((prev) => ({ ...prev, imageId: null }));
    toast.success("Imagem removida do comunicado.");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = draft.title.trim();
    const cleanMessage = draft.message.trim();
    const cleanCta = draft.ctaLabel.trim();

    if (!cleanTitle || !cleanMessage) {
      toast.error("Preencha o título e a descrição do popup.");
      return;
    }
    if (draft.startDate && draft.endDate && draft.endDate < draft.startDate) {
      toast.error("A data de encerramento não pode ser anterior à data de início.");
      return;
    }

    const nextConfig: DemoPopupConfig = {
      ...draft,
      title: cleanTitle,
      message: cleanMessage,
      ctaLabel: cleanCta || "Saiba mais",
      ctaUrl: draft.ctaUrl.trim() || "#horarios",
    };

    const ok = onUpdateState((prev) => ({ ...prev, popup: nextConfig }));
    if (!ok) {
      toast.error("Não foi possível salvar a demonstração no navegador.");
      return;
    }
    toast.success("Demonstração salva localmente.");
  };

  const handleOpenOnSite = () => {
    const hasUnsavedChanges = JSON.stringify(draft) !== JSON.stringify(state.popup);
    if (hasUnsavedChanges) {
      toast.info("Salve a demonstração antes de visualizar no site.");
      return;
    }
    const base = import.meta.env.BASE_URL || "/";
    const normalizedBase = base.endsWith("/") ? base : `${base}/`;
    window.open(`${normalizedBase}?demoPopup=1`, "_blank", "noopener,noreferrer");
  };

  const renderPopupCard = (compact = false) => {
    const isBanner = draft.styleVariant === "banner";
    return (
      <div
        className={`relative overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-2xl ${
          isBanner ? "w-full max-w-md" : "w-full max-w-sm"
        }`}
      >
        <div className="h-1.5 w-full" style={{ backgroundColor: draft.accentColor }} />
        {previewUrl && (
          <div className={compact ? "h-32 w-full overflow-hidden" : "h-40 w-full overflow-hidden"}>
            <img
              src={previewUrl}
              alt={draft.title || "Imagem do comunicado"}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold leading-snug text-foreground">
              {draft.title || "Título do comunicado"}
            </h3>
            <span
              className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground"
              aria-hidden="true"
            >
              <X className="size-3.5" />
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {draft.message || "Escreva a mensagem do popup para visualizar aqui."}
          </p>
          {(draft.startDate || draft.endDate) && (
            <p className="text-xs text-muted-foreground">
              Período: {draft.startDate || "Início imediato"} até {draft.endDate || "Sem término"}
            </p>
          )}
          <div className="pt-1">
            <span
              className="inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-semibold text-white"
              style={{ backgroundColor: draft.accentColor }}
            >
              {draft.ctaLabel || "Saiba mais"}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">Criador de popup</h2>
          <p className="text-sm text-muted-foreground">
            Configure um comunicado em destaque e simule a exibição sobre a landing page.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={draft.enabled ? "default" : "secondary"}>
            {draft.enabled ? "Ativo na demonstração" : "Inativo"}
          </Badge>
          <Button type="button" variant="outline" onClick={() => setPreviewModalOpen(true)}>
            <Eye className="mr-2 size-4" aria-hidden="true" />
            Visualizar prévia
          </Button>
          {import.meta.env.DEV && (
            <Button type="button" variant="outline" onClick={handleOpenOnSite}>
              <ExternalLink className="mr-2 size-4" aria-hidden="true" />
              Visualizar no site
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Configuração do comunicado</CardTitle>
            <CardDescription>
              Alterações atualizam a pré-visualização em tempo real.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="flex items-center justify-between rounded-md border border-border p-3">
                <div>
                  <Label htmlFor="popup-enabled" className="cursor-pointer font-medium">
                    Ativar popup na demonstração
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Simula o status de exibição sem alterar o site público.
                  </p>
                </div>
                <Switch
                  id="popup-enabled"
                  checked={draft.enabled}
                  onCheckedChange={(checked) => setDraft((p) => ({ ...p, enabled: checked }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="popup-title">Título</Label>
                <Input
                  id="popup-title"
                  value={draft.title}
                  onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                  placeholder="Ex.: Aulão de Sábado"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="popup-message">Descrição</Label>
                <Textarea
                  id="popup-message"
                  rows={3}
                  value={draft.message}
                  onChange={(e) => setDraft((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Mensagem exibida no popup..."
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="popup-cta-label">Texto do botão</Label>
                  <Input
                    id="popup-cta-label"
                    value={draft.ctaLabel}
                    onChange={(e) => setDraft((p) => ({ ...p, ctaLabel: e.target.value }))}
                    placeholder="Falar com a equipe"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="popup-cta-url">Link de destino</Label>
                  <Input
                    id="popup-cta-url"
                    value={draft.ctaUrl}
                    onChange={(e) => setDraft((p) => ({ ...p, ctaUrl: e.target.value }))}
                    placeholder="#horarios ou https://..."
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="popup-accent">Cor de destaque</Label>
                  <Select
                    value={draft.accentColor}
                    onValueChange={(v) => setDraft((p) => ({ ...p, accentColor: v }))}
                  >
                    <SelectTrigger id="popup-accent">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ACCENT_COLORS.map((c) => (
                        <SelectItem key={c.value} value={c.value}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="popup-position">Posição</Label>
                  <Select
                    value={draft.position}
                    onValueChange={(v) =>
                      setDraft((p) => ({ ...p, position: v as DemoPopupPosition }))
                    }
                  >
                    <SelectTrigger id="popup-position">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="center">Centralizado</SelectItem>
                      <SelectItem value="bottom-right">Canto inferior</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="popup-style">Estilo visual</Label>
                  <Select
                    value={draft.styleVariant}
                    onValueChange={(v) =>
                      setDraft((p) => ({ ...p, styleVariant: v as DemoPopupStyle }))
                    }
                  >
                    <SelectTrigger id="popup-style">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">Card</SelectItem>
                      <SelectItem value="banner">Banner</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="popup-start">Data de início (opcional)</Label>
                  <Input
                    id="popup-start"
                    type="date"
                    value={draft.startDate}
                    onChange={(e) => setDraft((p) => ({ ...p, startDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="popup-end">Data de encerramento (opcional)</Label>
                  <Input
                    id="popup-end"
                    type="date"
                    value={draft.endDate}
                    onChange={(e) => setDraft((p) => ({ ...p, endDate: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Imagem opcional (armazenada como Blob no IndexedDB)</Label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImagePlus className="mr-2 size-4" aria-hidden="true" />
                    {previewUrl ? "Trocar imagem" : "Enviar imagem"}
                  </Button>
                  {previewUrl && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setConfirmRemoveImage(true)}
                    >
                      <Trash2 className="mr-2 size-4 text-primary" aria-hidden="true" />
                      Remover imagem
                    </Button>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <Button type="submit" className="w-full sm:w-auto">
                  Salvar demonstração
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Pré-visualização ao vivo</CardTitle>
            <CardDescription>
              Atualização instantânea (
              {draft.position === "center" ? "Centralizado" : "Canto inferior"} ·{" "}
              {draft.styleVariant === "card" ? "Card" : "Banner"}).
            </CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-[20rem] items-center justify-center rounded-md border border-border bg-neutral-950/90 p-6">
            {renderPopupCard(true)}
          </CardContent>
        </Card>
      </div>

      <Dialog open={previewModalOpen} onOpenChange={setPreviewModalOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <div className="flex flex-wrap items-center justify-between gap-3 pr-6">
              <div>
                <DialogTitle className="text-lg font-semibold">
                  Pré-visualização sobre a landing page
                </DialogTitle>
                <DialogDescription>
                  Simulação visual apenas neste painel demonstrativo.
                </DialogDescription>
              </div>
              <div className="flex items-center gap-1 rounded-md border border-border p-1">
                <Button
                  type="button"
                  size="sm"
                  variant={previewDevice === "desktop" ? "default" : "ghost"}
                  onClick={() => setPreviewDevice("desktop")}
                >
                  <Monitor className="mr-1.5 size-4" aria-hidden="true" />
                  Desktop
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={previewDevice === "mobile" ? "default" : "ghost"}
                  onClick={() => setPreviewDevice("mobile")}
                >
                  <Smartphone className="mr-1.5 size-4" aria-hidden="true" />
                  Mobile
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="flex justify-center rounded-lg border border-border bg-muted/40 p-4">
            <div
              className={`relative flex min-h-[26rem] flex-col overflow-hidden rounded-md border border-border bg-[#090909] p-5 text-[#F5F3EF] transition-all ${
                previewDevice === "mobile" ? "w-[340px]" : "w-full"
              } ${
                draft.position === "bottom-right"
                  ? "items-end justify-end"
                  : "items-center justify-center"
              }`}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 border-b border-white/10 px-4 py-3 opacity-50">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                  Meu Treino Diário · Itabira MG (Simulação)
                </p>
              </div>
              <div className="relative z-10 w-full max-w-sm">{renderPopupCard()}</div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirmRemoveImage} onOpenChange={setConfirmRemoveImage}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remover imagem do popup?</AlertDialogTitle>
            <AlertDialogDescription>
              A imagem armazenada localmente no IndexedDB será excluída desta demonstração.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmRemoveImage}>Remover</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
