import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ExternalLink,
  Eye,
  ImagePlus,
  Monitor,
  Smartphone,
  Trash2,
} from "lucide-react";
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
import { PopupDisplayCard } from "@/components/painel-demo/PopupDisplayCard";
import {
  deleteDemoImage,
  getDemoImage,
  saveDemoImage,
  type DemoPanelState,
  type DemoPopupConfig,
  type DemoPopupImageAspectRatio,
  type DemoPopupImageFit,
  type DemoPopupImagePosition,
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

const ASPECT_RATIO_OPTIONS: { value: DemoPopupImageAspectRatio; label: string }[] = [
  { value: "16:9", label: "16:9 · Banner" },
  { value: "4:3", label: "4:3 · Foto" },
  { value: "1:1", label: "1:1 · Quadrada" },
  { value: "4:5", label: "4:5 · Cartaz" },
];

const RECOMMENDED_DIMENSIONS = [
  { label: "Banner (16:9)", value: "1200×675" },
  { label: "Foto (4:3)", value: "1200×900" },
  { label: "Cartaz (4:5)", value: "1080×1350" },
  { label: "Quadrada (1:1)", value: "1080×1080" },
];

export function PopupBuilderModule({ state, onUpdateState }: PopupBuilderModuleProps) {
  const [draft, setDraft] = useState<DemoPopupConfig>(() => state.popup);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState(false);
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
      setImageLoading(false);
      return;
    }

    setImageLoading(true);
    getDemoImage(draft.imageId)
      .then((blob) => {
        if (!active) return;
        if (!blob) {
          setPreviewUrl(null);
          setImageLoading(false);
          return;
        }
        objectUrl = URL.createObjectURL(blob);
        setPreviewUrl(objectUrl);
        setImageLoading(false);
      })
      .catch(() => {
        if (active) {
          setPreviewUrl(null);
          setImageLoading(false);
        }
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
    const targetUrl = new URL(normalizedBase, window.location.origin);
    targetUrl.searchParams.set("demoPopup", "1");
    window.open(targetUrl.toString(), "_blank", "noopener,noreferrer");
  };

  const renderPopupPreview = (showSchedule = false) => (
    <PopupDisplayCard
      popup={draft}
      imageUrl={previewUrl}
      imageLoading={imageLoading}
      badgeLabel={showSchedule ? undefined : "Prévia local"}
      showSchedule={showSchedule}
    />
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Criador de popup
            </h2>
            <p className="text-sm text-muted-foreground">
              Configure um comunicado em destaque e simule a exibição sobre a landing page.
            </p>
          </div>
          <div className="pt-0.5 md:hidden">
            <Badge variant={draft.enabled ? "default" : "secondary"}>
              {draft.enabled ? "Ativo na demonstração" : "Inativo"}
            </Badge>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center md:w-auto">
          <Badge
            variant={draft.enabled ? "default" : "secondary"}
            className="hidden md:inline-flex"
          >
            {draft.enabled ? "Ativo na demonstração" : "Inativo"}
          </Badge>
          <Button
            type="button"
            variant="outline"
            onClick={() => setPreviewModalOpen(true)}
            className="min-h-10 w-full justify-center whitespace-nowrap sm:min-h-9 sm:w-auto"
          >
            <Eye className="mr-2 size-4 shrink-0" aria-hidden="true" />
            Visualizar prévia
          </Button>
          <Button
            type="button"
            variant="default"
            onClick={handleOpenOnSite}
            className="min-h-10 w-full justify-center whitespace-nowrap sm:min-h-9 sm:w-auto"
          >
            <ExternalLink className="mr-2 size-4 shrink-0" aria-hidden="true" />
            Visualizar no site
          </Button>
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

              <div className="space-y-4 rounded-md border border-border/80 bg-muted/20 p-3.5">
                <div className="grid gap-4 md:grid-cols-12 md:items-start">
                  <div className="space-y-2 md:col-span-6">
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

                  <div className="space-y-1.5 rounded-md border border-border/70 bg-background/60 p-2.5 md:col-span-6">
                    <p className="text-xs font-medium text-foreground">Dimensões sugeridas</p>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                      {RECOMMENDED_DIMENSIONS.map((item) => (
                        <div key={item.label} className="flex items-center justify-between gap-1">
                          <span>{item.label}:</span>
                          <span className="font-mono text-foreground/90">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 border-t border-border/70 pt-3">
                  <div>
                    <p className="text-xs font-semibold text-foreground">Enquadramento da imagem</p>
                    <p className="text-xs text-muted-foreground">
                      Ajusta apenas a exibição na prévia e no popup. O arquivo original permanece
                      intacto.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-12">
                    <div className="space-y-1.5 sm:col-span-4">
                      <Label htmlFor="popup-aspect-ratio">Proporção</Label>
                      <Select
                        value={draft.imageAspectRatio}
                        onValueChange={(v) =>
                          setDraft((p) => ({
                            ...p,
                            imageAspectRatio: v as DemoPopupImageAspectRatio,
                          }))
                        }
                      >
                        <SelectTrigger id="popup-aspect-ratio">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ASPECT_RATIO_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5 sm:col-span-5">
                      <Label htmlFor="popup-image-fit">Modo de exibição</Label>
                      <Select
                        value={draft.imageFit}
                        onValueChange={(v) =>
                          setDraft((p) => ({ ...p, imageFit: v as DemoPopupImageFit }))
                        }
                      >
                        <SelectTrigger id="popup-image-fit">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="contain">Imagem inteira (contain)</SelectItem>
                          <SelectItem value="cover">Preencher quadro (cover)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5 sm:col-span-3">
                      <Label htmlFor="popup-image-position">Posição</Label>
                      <Select
                        value={draft.imagePosition}
                        onValueChange={(v) =>
                          setDraft((p) => ({
                            ...p,
                            imagePosition: v as DemoPopupImagePosition,
                          }))
                        }
                      >
                        <SelectTrigger id="popup-image-position">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="center">Centro</SelectItem>
                          <SelectItem value="top">Topo</SelectItem>
                          <SelectItem value="bottom">Inferior</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {draft.imageFit === "cover" && (
                    <div
                      role="status"
                      className="flex items-start gap-2 rounded-md border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-300"
                    >
                      <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        O modo <strong>cover</strong> preenche todo o quadro e pode cortar bordas ou
                        textos em cartazes. Use <strong>contain</strong> para exibir a arte
                        completa.
                      </span>
                    </div>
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
              {draft.styleVariant === "card" ? "Card" : "Banner"} · {draft.imageAspectRatio} ·{" "}
              {draft.imageFit}).
            </CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-[20rem] items-center justify-center rounded-md border border-border bg-neutral-950/90 p-4 sm:p-6">
            {renderPopupPreview(true)}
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

          <div className="flex justify-center overflow-x-hidden rounded-lg border border-border bg-muted/40 p-3 sm:p-4">
            <div
              className={`relative flex min-h-[28rem] flex-col overflow-hidden rounded-md border border-border bg-[#090909] p-4 pt-12 text-[#F5F3EF] transition-[width] duration-200 ease-out motion-reduce:transition-none sm:p-5 sm:pt-14 ${
                previewDevice === "mobile" ? "w-[360px] max-w-full" : "w-full"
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
              <div className="relative z-10 flex w-full justify-center">
                {renderPopupPreview(false)}
              </div>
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
