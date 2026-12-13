import { X } from "lucide-react";

import type {
  DemoPopupConfig,
  DemoPopupImageAspectRatio,
  DemoPopupImageFit,
  DemoPopupImagePosition,
} from "@/lib/demo-panel-storage";

function isSafePopupDestinationUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "#horarios";
  if (trimmed.startsWith("#") || trimmed.startsWith("/")) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    // URL inválida cai no fallback seguro
  }
  return "#horarios";
}

const ASPECT_RATIO_CLASSES: Record<DemoPopupImageAspectRatio, string> = {
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "1:1": "aspect-square",
  "4:5": "aspect-[4/5]",
};

const FIT_CLASSES: Record<DemoPopupImageFit, string> = {
  contain: "object-contain",
  cover: "object-cover",
};

const POSITION_CLASSES: Record<DemoPopupImagePosition, string> = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
};

type PopupDisplayCardProps = {
  popup: DemoPopupConfig;
  imageUrl: string | null;
  imageLoading?: boolean | undefined;
  badgeLabel?: string | undefined;
  interactive?: boolean | undefined;
  onClose?: (() => void) | undefined;
  showSchedule?: boolean | undefined;
};

/**
 * Shared popup card presentation used by both the CRM preview and the DEV landing overlay.
 */
export function PopupDisplayCard({
  popup,
  imageUrl,
  imageLoading = false,
  badgeLabel,
  interactive = false,
  onClose,
  showSchedule = false,
}: PopupDisplayCardProps) {
  const isBanner = popup.styleVariant === "banner";
  const aspectClass = ASPECT_RATIO_CLASSES[popup.imageAspectRatio] ?? ASPECT_RATIO_CLASSES["16:9"];
  const fitClass = FIT_CLASSES[popup.imageFit] ?? FIT_CLASSES.contain;
  const positionClass = POSITION_CLASSES[popup.imagePosition] ?? POSITION_CLASSES.center;
  const shouldReserveMediaBox = Boolean(popup.imageId || imageUrl);
  const safeHref = isSafePopupDestinationUrl(popup.ctaUrl);
  const isExternal = safeHref.startsWith("http://") || safeHref.startsWith("https://");
  const titleText = popup.title.trim() || "Título do comunicado";
  const messageText = popup.message.trim() || "Escreva a mensagem do popup para visualizar aqui.";
  const ctaText = popup.ctaLabel.trim() || "Saiba mais";

  return (
    <div
      className={`pointer-events-auto flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-lg border border-white/15 bg-[#121316] font-sans text-[#F5F3EF] shadow-2xl ${
        isBanner ? "max-w-md" : "max-w-sm"
      }`}
    >
      <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: popup.accentColor }} />

      {shouldReserveMediaBox && (
        <div
          className={`relative w-full shrink-0 overflow-hidden bg-[#1A1C21] max-h-[42dvh] ${aspectClass}`}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={titleText}
              className={`block h-full w-full ${fitClass} ${positionClass}`}
            />
          ) : imageLoading ? (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-[#1A1C21] text-xs text-white/40"
            >
              Carregando imagem...
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-[#1A1C21] text-xs text-white/40"
            >
              Imagem indisponível
            </div>
          )}
        </div>
      )}

      <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            {badgeLabel && (
              <span className="inline-block rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/70">
                {badgeLabel}
              </span>
            )}
            <h2 className="break-words text-base font-semibold leading-snug text-white sm:text-lg">
              {titleText}
            </h2>
          </div>

          {interactive && onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar prévia do popup"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-white/75 transition-[background-color,color,transform] duration-150 ease-out hover:bg-white/10 hover:text-white active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : (
            <span
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-white/65"
              aria-hidden="true"
            >
              <X className="size-4" />
            </span>
          )}
        </div>

        <p className="break-words text-sm leading-relaxed text-white/80">{messageText}</p>

        {showSchedule && (popup.startDate || popup.endDate) && (
          <p className="text-xs text-white/60">
            Período: {popup.startDate || "Início imediato"} até {popup.endDate || "Sem término"}
          </p>
        )}

        <div className="pt-1">
          {interactive ? (
            <a
              href={safeHref}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              onClick={() => {
                if (!isExternal && onClose) onClose();
              }}
              className="inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 text-xs font-semibold text-white transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 motion-reduce:transition-none motion-reduce:active:scale-100 sm:text-sm"
              style={{ backgroundColor: popup.accentColor }}
            >
              {ctaText}
            </a>
          ) : (
            <span
              className="inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 text-xs font-semibold text-white sm:text-sm"
              style={{ backgroundColor: popup.accentColor }}
            >
              {ctaText}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
