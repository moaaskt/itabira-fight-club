import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";

import { galleryItems } from "@/content/site";
import { cn } from "@/lib/utils";

import { SectionHeading } from "../SectionHeading";
import { TemporaryImage } from "../TemporaryImage";

type GalleryItem = (typeof galleryItems)[number];

const ratioClasses: Record<GalleryItem["ratio"], string> = {
  wide: "aspect-[4/3]",
  standard: "aspect-square",
  tall: "aspect-[4/5]",
};

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex === null ? null : (galleryItems[selectedIndex] ?? null);
  const selectedStrongContrast = Boolean(selected && "strongContrast" in selected && selected.strongContrast);

  function move(direction: number) {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + direction + galleryItems.length) % galleryItems.length;
    });
  }

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  return (
    <section id="galeria" aria-labelledby="gallery-title" className="section-pad bg-background">
      <div className="section-shell">
        <SectionHeading
          id="gallery-title"
          eyebrow="NOSSO ACERVO"
          title="CADA REGISTRO CONTA UMA PARTE DESSA HISTÓRIA."
          description="Registros de treinos, turmas, seminários, eventos e conquistas da nossa comunidade."
          number="03"
        />

        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, index) => {
            const hasStrongContrast = Boolean("strongContrast" in item && item.strongContrast);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative mb-4 block w-full break-inside-avoid overflow-hidden border border-border text-left"
                aria-label={`Ampliar imagem: ${item.title}`}
              >
                <TemporaryImage
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width={item.ratio === "tall" ? "1152" : "1472"}
                  height={item.ratio === "tall" ? "1440" : "1104"}
                  wrapperClassName={cn(ratioClasses[item.ratio])}
                  className={cn(
                    "transition-transform duration-700 pointer-fine:group-hover:scale-105",
                    hasStrongContrast && "image-grade-strong",
                  )}
                />
                {hasStrongContrast && (
                  <>
                    <span
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-background/40"
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute inset-0 shadow-[inset_0_0_96px_rgba(0,0,0,0.65)]"
                      aria-hidden="true"
                    />
                  </>
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <span>
                    <span className="technical-label block text-primary">{item.category}</span>
                    <span className="mt-2 block font-display text-2xl uppercase text-foreground">{item.title}</span>
                  </span>
                  <span className="flex size-10 shrink-0 items-center justify-center border border-foreground/30 bg-background/50 text-foreground backdrop-blur-sm transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Dialog.Root open={selected !== null} onOpenChange={(open) => !open && setSelectedIndex(null)}>
        {selected && (
          <Dialog.Portal>
            <Dialog.Overlay className="lightbox-overlay fixed inset-0 z-[70] bg-background/95 backdrop-blur-md" />
            <Dialog.Content className="lightbox-content fixed left-1/2 top-1/2 z-[80] max-h-[92svh] w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain border border-border bg-background p-3 shadow-brand md:p-5">
              <div className="flex items-start justify-between gap-4 px-2 pb-4 pt-1">
                <div>
                  <Dialog.Title className="font-display text-2xl uppercase text-foreground md:text-3xl">
                    {selected.title}
                  </Dialog.Title>
                  <Dialog.Description className="technical-label mt-2 text-muted-foreground">
                    {selected.category}
                  </Dialog.Description>
                </div>
                <Dialog.Close className="flex size-11 shrink-0 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary" aria-label="Fechar imagem">
                  <X aria-hidden="true" />
                </Dialog.Close>
              </div>
              <div className="flex h-[55svh] max-h-[65svh] items-center justify-center overflow-hidden bg-secondary md:h-[65svh]">
                <img
                  key={selected.id}
                  src={selected.image}
                  alt={selected.alt}
                  decoding="async"
                  className={cn(
                    "lightbox-image-fade image-grade h-full max-h-[65svh] w-full object-contain",
                    selectedStrongContrast && "image-grade-strong",
                  )}
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4">
                <button type="button" onClick={() => move(-1)} className="inline-flex min-h-11 items-center gap-2 border border-border px-4 font-body text-xs font-semibold uppercase tracking-wider text-foreground hover:border-primary">
                  <ArrowLeft className="size-4" aria-hidden="true" /> Anterior
                </button>
                <span className="technical-label text-muted-foreground">
                  {String((selectedIndex ?? 0) + 1).padStart(2, "0")} / {String(galleryItems.length).padStart(2, "0")}
                </span>
                <button type="button" onClick={() => move(1)} className="inline-flex min-h-11 items-center gap-2 border border-border px-4 font-body text-xs font-semibold uppercase tracking-wider text-foreground hover:border-primary">
                  Próxima <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </section>
  );
}
