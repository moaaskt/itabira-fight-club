import { useEffect, useState } from "react";
import { X } from "lucide-react";

import { getDemoImage, loadDemoPanelState, type DemoPopupConfig } from "@/lib/demo-panel-storage";

function isSafeDestinationUrl(raw: string): string {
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

function isWithinSchedule(popup: DemoPopupConfig): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (popup.startDate && today < popup.startDate) return false;
  if (popup.endDate && today > popup.endDate) return false;
  return true;
}

export function DemoLandingPopupOverlay() {
  const [visible, setVisible] = useState(false);
  const [popup, setPopup] = useState<DemoPopupConfig | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!import.meta.env.DEV || typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("demoPopup") !== "1") return;

    const saved = loadDemoPanelState().popup;
    if (!saved.enabled || !isWithinSchedule(saved)) return;

    setPopup(saved);
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible || !popup?.imageId) {
      setImageUrl(null);
      return;
    }

    let active = true;
    let objectUrl: string | null = null;

    getDemoImage(popup.imageId)
      .then((blob) => {
        if (!active || !blob || !blob.type.startsWith("image/")) return;
        objectUrl = URL.createObjectURL(blob);
        setImageUrl(objectUrl);
      })
      .catch(() => {
        if (active) setImageUrl(null);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [visible, popup?.imageId]);

  if (!import.meta.env.DEV || !visible || !popup) return null;

  const isBottomRight = popup.position === "bottom-right";
  const isBanner = popup.styleVariant === "banner";
  const safeHref = isSafeDestinationUrl(popup.ctaUrl);
  const isExternal = safeHref.startsWith("http://") || safeHref.startsWith("https://");

  return (
    <div
      role="dialog"
      aria-modal={!isBottomRight}
      aria-label={popup.title}
      className={`fixed inset-0 z-[120] flex p-4 sm:p-6 ${
        isBottomRight
          ? "pointer-events-none items-end justify-end"
          : "items-center justify-center bg-black/70 backdrop-blur-xs"
      }`}
    >
      <div
        className={`pointer-events-auto relative overflow-hidden rounded-lg border border-white/15 bg-[#121316] text-[#F5F3EF] shadow-2xl ${
          isBanner ? "w-full max-w-md" : "w-full max-w-sm"
        }`}
      >
        <div className="h-1.5 w-full" style={{ backgroundColor: popup.accentColor }} />

        {imageUrl && (
          <div className="h-44 w-full overflow-hidden">
            <img src={imageUrl} alt={popup.title} className="h-full w-full object-cover" />
          </div>
        )}

        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-block rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white/70">
                Prévia local (DEV)
              </span>
              <h2 className="text-lg font-semibold leading-snug text-white">{popup.title}</h2>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              aria-label="Fechar prévia do popup"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <p className="text-sm leading-relaxed text-white/80">{popup.message}</p>

          <div className="pt-1">
            <a
              href={safeHref}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              onClick={() => {
                if (!isExternal) setVisible(false);
              }}
              className="inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: popup.accentColor }}
            >
              {popup.ctaLabel || "Saiba mais"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
