import { useEffect, useRef, useState } from "react";
import { ImageOff, ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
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
import {
  DEMO_GALLERY_CATEGORIES,
  deleteDemoImage,
  getDemoImage,
  saveDemoImage,
  type DemoGalleryAlbum,
  type DemoGalleryCategory,
  type DemoPanelState,
} from "@/lib/demo-panel-storage";

type GalleryModuleProps = {
  state: DemoPanelState;
  onUpdateState: (updater: (prev: DemoPanelState) => DemoPanelState) => boolean;
};

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_IMAGES = 60;

type AlbumThumbnailsProps = {
  imageIds: string[];
  onOpenImage: (id: string, url: string) => void;
  onRequestDeleteImage: (id: string) => void;
};

function AlbumThumbnails({ imageIds, onOpenImage, onRequestDeleteImage }: AlbumThumbnailsProps) {
  const [urls, setUrls] = useState<Record<string, string | null>>({});
  const imageIdsKey = imageIds.join("|");

  useEffect(() => {
    let active = true;
    const createdUrls: string[] = [];

    if (imageIds.length === 0) {
      setUrls({});
      return;
    }

    Promise.all(
      imageIds.map(async (id) => {
        try {
          const blob = await getDemoImage(id);
          if (!blob || !blob.type.startsWith("image/")) {
            return [id, null] as const;
          }
          const objectUrl = URL.createObjectURL(blob);
          createdUrls.push(objectUrl);
          return [id, objectUrl] as const;
        } catch {
          return [id, null] as const;
        }
      }),
    ).then((entries) => {
      if (!active) {
        for (const url of createdUrls) URL.revokeObjectURL(url);
        return;
      }
      setUrls(Object.fromEntries(entries));
    });

    return () => {
      active = false;
      for (const url of createdUrls) URL.revokeObjectURL(url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageIdsKey]);

  if (imageIds.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
        Nenhuma foto neste álbum. Use &ldquo;Adicionar fotos&rdquo;.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
      {imageIds.map((id) => {
        const url = urls[id];
        return (
          <div
            key={id}
            className="group relative aspect-square overflow-hidden rounded-md border border-border bg-muted/40"
          >
            {url ? (
              <button
                type="button"
                onClick={() => onOpenImage(id, url)}
                className="block size-full cursor-pointer focus-visible:outline-none"
                aria-label="Ampliar foto"
              >
                <img
                  src={url}
                  alt="Foto do álbum demonstrativo"
                  className="size-full object-cover transition-transform group-hover:scale-105"
                />
              </button>
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-1 p-2 text-center text-[11px] text-muted-foreground">
                <ImageOff className="size-4" aria-hidden="true" />
                <span>Imagem indisponível</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => onRequestDeleteImage(id)}
              aria-label="Excluir foto"
              title="Excluir foto"
              className="absolute right-1.5 top-1.5 inline-flex size-7 items-center justify-center rounded-md border border-border bg-background/90 text-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function GalleryModule({ state, onUpdateState }: GalleryModuleProps) {
  const [albumDialogOpen, setAlbumDialogOpen] = useState(false);
  const [editingAlbumId, setEditingAlbumId] = useState<string | null>(null);
  const [deleteAlbumTarget, setDeleteAlbumTarget] = useState<DemoGalleryAlbum | null>(null);
  const [deleteImageTarget, setDeleteImageTarget] = useState<{
    albumId: string;
    imageId: string;
  } | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{
    albumName: string;
    url: string;
  } | null>(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<DemoGalleryCategory>("Outros");
  const [eventDate, setEventDate] = useState("");

  const uploadAlbumIdRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalImages = state.gallery.reduce((sum, album) => sum + album.imageIds.length, 0);

  const openCreateAlbum = () => {
    setEditingAlbumId(null);
    setName("");
    setDescription("");
    setCategory("Outros");
    setEventDate(new Date().toISOString().slice(0, 10));
    setAlbumDialogOpen(true);
  };

  const openEditAlbum = (album: DemoGalleryAlbum) => {
    setEditingAlbumId(album.id);
    setName(album.name);
    setDescription(album.description);
    setCategory(album.category);
    setEventDate(album.eventDate);
    setAlbumDialogOpen(true);
  };

  const handleSaveAlbum = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanDesc = description.trim();
    if (!cleanName || !eventDate) {
      toast.error("Preencha o nome e a data do evento do álbum.");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const saved = onUpdateState((prev) => {
      if (editingAlbumId) {
        return {
          ...prev,
          gallery: prev.gallery.map((album) =>
            album.id === editingAlbumId
              ? { ...album, name: cleanName, description: cleanDesc, category, eventDate }
              : album,
          ),
        };
      }
      const newAlbum: DemoGalleryAlbum = {
        id: `album-${Date.now()}`,
        name: cleanName,
        description: cleanDesc,
        category,
        eventDate,
        imageIds: [],
        createdAt: today,
      };
      return { ...prev, gallery: [newAlbum, ...prev.gallery] };
    });

    if (!saved) {
      toast.error("Não foi possível salvar o álbum no armazenamento local.");
      return;
    }

    toast.success(editingAlbumId ? "Álbum atualizado." : "Álbum criado.");
    setAlbumDialogOpen(false);
  };

  const triggerUploadForAlbum = (albumId: string) => {
    uploadAlbumIdRef.current = albumId;
    fileInputRef.current?.click();
  };

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    const targetAlbumId = uploadAlbumIdRef.current;
    uploadAlbumIdRef.current = null;
    if (!targetAlbumId || files.length === 0) return;

    let currentTotal = state.gallery.reduce((sum, album) => sum + album.imageIds.length, 0);
    const savedIds: string[] = [];

    for (let i = 0; i < files.length; i += 1) {
      const file = files[i]!;
      if (!ALLOWED_TYPES.includes(file.type)) {
        toast.error(`Formato não suportado: ${file.name}. Use JPEG, PNG ou WebP.`);
        continue;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        toast.error(`Arquivo acima de 5 MB: ${file.name}.`);
        continue;
      }
      if (currentTotal >= MAX_TOTAL_IMAGES) {
        toast.error(`Limite de ${MAX_TOTAL_IMAGES} fotos da demonstração atingido.`);
        break;
      }

      const imageId = `gallery-${targetAlbumId}-${Date.now()}-${i}`;
      try {
        await saveDemoImage(imageId, file);
        savedIds.push(imageId);
        currentTotal += 1;
      } catch {
        toast.error("Espaço insuficiente no navegador para salvar a imagem.");
        break;
      }
    }

    if (savedIds.length === 0) return;

    const updated = onUpdateState((prev) => ({
      ...prev,
      gallery: prev.gallery.map((album) =>
        album.id === targetAlbumId
          ? { ...album, imageIds: [...album.imageIds, ...savedIds] }
          : album,
      ),
    }));

    if (!updated) {
      await Promise.allSettled(savedIds.map((id) => deleteDemoImage(id)));
      toast.error("Espaço insuficiente no armazenamento local para registrar as fotos.");
      return;
    }

    toast.success(
      savedIds.length === 1
        ? "1 foto adicionada ao álbum."
        : `${savedIds.length} fotos adicionadas ao álbum.`,
    );
  };

  const handleConfirmDeleteImage = async () => {
    if (!deleteImageTarget) return;
    const { albumId, imageId } = deleteImageTarget;
    setDeleteImageTarget(null);

    try {
      await deleteDemoImage(imageId);
    } catch {
      // Ignora erro caso blob já tenha sido removido
    }

    const ok = onUpdateState((prev) => ({
      ...prev,
      gallery: prev.gallery.map((album) =>
        album.id === albumId
          ? { ...album, imageIds: album.imageIds.filter((id) => id !== imageId) }
          : album,
      ),
    }));

    if (ok) toast.success("Foto excluída do álbum.");
    else toast.error("Não foi possível atualizar o álbum.");
  };

  const handleConfirmDeleteAlbum = async () => {
    if (!deleteAlbumTarget) return;
    const target = deleteAlbumTarget;
    setDeleteAlbumTarget(null);

    // Exclui somente os blobs pertencentes a este álbum, preservando Popup e demais dados
    await Promise.allSettled(target.imageIds.map((id) => deleteDemoImage(id)));

    const ok = onUpdateState((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((album) => album.id !== target.id),
    }));

    if (ok) toast.success("Álbum excluído.");
    else toast.error("Não foi possível excluir o álbum.");
  };

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFilesSelected}
        className="hidden"
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">Galeria de fotos</h2>
          <p className="text-sm text-muted-foreground">
            Acervo demonstrativo salvo apenas neste navegador (não visível para visitantes).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            {totalImages}/{MAX_TOTAL_IMAGES} fotos
          </Badge>
          <Button type="button" onClick={openCreateAlbum}>
            <Plus className="mr-2 size-4" aria-hidden="true" />
            Novo álbum
          </Button>
        </div>
      </div>

      {state.gallery.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Nenhum álbum criado</CardTitle>
            <CardDescription>
              Crie um álbum e adicione fotos JPEG, PNG ou WebP (até 5 MB cada, máximo de{" "}
              {MAX_TOTAL_IMAGES} fotos na demonstração).
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid gap-4">
          {state.gallery.map((album) => (
            <Card key={album.id}>
              <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{album.category}</Badge>
                    <Badge variant="secondary">
                      {album.imageIds.length} {album.imageIds.length === 1 ? "foto" : "fotos"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{album.eventDate}</span>
                  </div>
                  <CardTitle className="text-base font-semibold">{album.name}</CardTitle>
                  {album.description && <CardDescription>{album.description}</CardDescription>}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={() => triggerUploadForAlbum(album.id)}
                  >
                    <ImagePlus className="mr-1.5 size-3.5" aria-hidden="true" />
                    Adicionar fotos
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openEditAlbum(album)}
                  >
                    <Pencil className="mr-1.5 size-3.5" aria-hidden="true" />
                    Editar
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setDeleteAlbumTarget(album)}
                  >
                    <Trash2 className="mr-1.5 size-3.5 text-primary" aria-hidden="true" />
                    Excluir
                  </Button>
                </div>
              </CardHeader>

              <CardContent>
                <AlbumThumbnails
                  imageIds={album.imageIds}
                  onOpenImage={(_id, url) => setLightboxImage({ albumName: album.name, url })}
                  onRequestDeleteImage={(imageId) =>
                    setDeleteImageTarget({ albumId: album.id, imageId })
                  }
                />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={albumDialogOpen} onOpenChange={setAlbumDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              {editingAlbumId ? "Editar álbum" : "Novo álbum"}
            </DialogTitle>
            <DialogDescription>
              Organize registros demonstrativos por evento ou categoria.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveAlbum} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="album-name">Nome do álbum</Label>
              <Input
                id="album-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Graduação de Dezembro"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="album-category">Categoria</Label>
                <Select
                  value={category}
                  onValueChange={(v) => setCategory(v as DemoGalleryCategory)}
                >
                  <SelectTrigger id="album-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DEMO_GALLERY_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="album-date">Data do evento</Label>
                <Input
                  id="album-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="album-description">Descrição (opcional)</Label>
              <Textarea
                id="album-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Breve descrição do álbum..."
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAlbumDialogOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar álbum</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(lightboxImage)}
        onOpenChange={(open) => !open && setLightboxImage(null)}
      >
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">{lightboxImage?.albumName}</DialogTitle>
            <DialogDescription>Visualização ampliada da foto selecionada.</DialogDescription>
          </DialogHeader>
          {lightboxImage && (
            <div className="flex justify-center overflow-hidden rounded-md border border-border bg-black/80 p-2">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.albumName}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(deleteImageTarget)}
        onOpenChange={(open) => !open && setDeleteImageTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir foto?</AlertDialogTitle>
            <AlertDialogDescription>
              A foto selecionada será removida do álbum e do armazenamento local.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDeleteImage}>Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={Boolean(deleteAlbumTarget)}
        onOpenChange={(open) => !open && setDeleteAlbumTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir álbum?</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir &ldquo;{deleteAlbumTarget?.name}&rdquo; e suas{" "}
              {deleteAlbumTarget?.imageIds.length ?? 0} foto(s)? Imagens de outros módulos serão
              preservadas.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDeleteAlbum}>Excluir</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
