import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
  createInitialDemoState,
  deleteDemoImage,
  type DemoPanelState,
  type DemoSettings,
} from "@/lib/demo-panel-storage";

import { DEMO_SECTIONS, SECTION_META } from "../demo-sections";

type SettingsModuleProps = {
  state: DemoPanelState;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
};

function isValidDemoPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

export function SettingsModule({ state, onUpdateState }: SettingsModuleProps) {
  const [draft, setDraft] = useState<DemoSettings>(() => state.settings);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setDraft(state.settings);
  }, [state.settings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSchool = draft.schoolName.trim();
    const cleanAddress = draft.addressDisplay.trim();
    const cleanPhone = draft.phoneDisplay.trim();
    const cleanWhatsapp = draft.whatsappDisplay.trim();
    const cleanMessage = draft.highlightMessage.trim();

    if (!cleanSchool || !cleanAddress) {
      toast.error("Preencha o nome institucional e o endereço demonstrativo.");
      return;
    }
    if (!isValidDemoPhone(cleanPhone)) {
      toast.error("Telefone demonstrativo inválido. Informe DDD e número (10 a 13 dígitos).");
      return;
    }
    if (!isValidDemoPhone(cleanWhatsapp)) {
      toast.error("WhatsApp demonstrativo inválido. Informe DDD e número (10 a 13 dígitos).");
      return;
    }

    const ok = onUpdateState((prev) => ({
      ...prev,
      settings: {
        ...draft,
        schoolName: cleanSchool,
        phoneDisplay: cleanPhone,
        whatsappDisplay: cleanWhatsapp,
        addressDisplay: cleanAddress,
        highlightMessage: cleanMessage,
      },
    }));

    if (ok) toast.success("Demonstração salva localmente.");
    else toast.error("Não foi possível salvar as configurações no navegador.");
  };

  const handleConfirmReset = async () => {
    setConfirmReset(false);

    const imageIdsToRemove = [
      ...state.gallery.flatMap((album) => album.imageIds),
      ...(state.popup.imageId ? [state.popup.imageId] : []),
    ];
    await Promise.allSettled(imageIdsToRemove.map((id) => deleteDemoImage(id)));

    const ok = onUpdateState(() => ({
      ...createInitialDemoState(),
      demoAuthenticated: true,
    }));

    if (ok) toast.success("Dados de demonstração restaurados.");
    else toast.error("Erro ao restaurar dados de demonstração.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Configurações</h2>
        <p className="text-sm text-muted-foreground">
          Dados demonstrativos locais. Utilize apenas informações fictícias (não sincroniza com o
          site público).
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">
              Dados institucionais (demonstração)
            </CardTitle>
            <CardDescription>
              Simulação das informações exibidas nos módulos deste painel.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="settings-school">Nome institucional</Label>
              <Input
                id="settings-school"
                value={draft.schoolName}
                onChange={(e) => setDraft((p) => ({ ...p, schoolName: e.target.value }))}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="settings-phone">Telefone demonstrativo</Label>
                <Input
                  id="settings-phone"
                  value={draft.phoneDisplay}
                  onChange={(e) => setDraft((p) => ({ ...p, phoneDisplay: e.target.value }))}
                  placeholder="(31) 3000-0000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="settings-whatsapp">WhatsApp demonstrativo</Label>
                <Input
                  id="settings-whatsapp"
                  value={draft.whatsappDisplay}
                  onChange={(e) => setDraft((p) => ({ ...p, whatsappDisplay: e.target.value }))}
                  placeholder="(31) 90000-0000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="settings-address">Endereço demonstrativo</Label>
              <Input
                id="settings-address"
                value={draft.addressDisplay}
                onChange={(e) => setDraft((p) => ({ ...p, addressDisplay: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="settings-highlight">Mensagem de destaque</Label>
              <Textarea
                id="settings-highlight"
                rows={3}
                value={draft.highlightMessage}
                onChange={(e) => setDraft((p) => ({ ...p, highlightMessage: e.target.value }))}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Preferências do painel</CardTitle>
            <CardDescription>
              Preferências salvas localmente para esta demonstração.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="settings-default-section">Seção inicial preferida</Label>
              <Select
                value={draft.preferences.defaultSection}
                onValueChange={(value) =>
                  setDraft((p) => ({
                    ...p,
                    preferences: { ...p.preferences, defaultSection: value },
                  }))
                }
              >
                <SelectTrigger id="settings-default-section">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DEMO_SECTIONS.map((sec) => (
                    <SelectItem key={sec} value={sec}>
                      {SECTION_META[sec].label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between rounded-md border border-border p-3">
              <div>
                <Label htmlFor="settings-recent" className="cursor-pointer font-medium">
                  Exibir atividades recentes
                </Label>
                <p className="text-xs text-muted-foreground">
                  Preferência demonstrativa da visão geral.
                </p>
              </div>
              <Switch
                id="settings-recent"
                checked={draft.preferences.showRecentActivity}
                onCheckedChange={(checked) =>
                  setDraft((p) => ({
                    ...p,
                    preferences: { ...p.preferences, showRecentActivity: checked },
                  }))
                }
              />
            </div>
          </CardContent>
        </Card>

        <div>
          <Button type="submit" className="w-full sm:w-auto">
            Salvar demonstração
          </Button>
        </div>
      </form>

      <Card className="border-primary/30">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Restaurar dados de demonstração</CardTitle>
          <CardDescription>
            Apaga álbuns, imagens do IndexedDB e alterações salvas em todos os módulos, retornando
            ao estado inicial de exemplo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button type="button" variant="outline" onClick={() => setConfirmReset(true)}>
            <RotateCcw className="mr-2 size-4 text-primary" aria-hidden="true" />
            Restaurar dados iniciais
          </Button>
        </CardContent>
      </Card>

      <AlertDialog open={confirmReset} onOpenChange={setConfirmReset}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Restaurar dados de demonstração?</AlertDialogTitle>
            <AlertDialogDescription>
              Todas as alterações feitas nos módulos e as fotos salvas localmente serão removidas.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReset}>Restaurar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
