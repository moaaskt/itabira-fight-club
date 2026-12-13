import { useEffect, useState } from "react";

import { PopupDisplayCard } from "@/components/painel-demo/PopupDisplayCard";
import { getDemoImage, loadDemoPanelState, type DemoPopupConfig } from "@/lib/demo-panel-storage";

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
  const [imageLoading, setImageLoading] = useState(false);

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
    if (!visible) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVisible(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible]);

  useEffect(() => {
    if (!visible || !popup?.imageId) {
      setImageUrl(null);
      setImageLoading(false);
      return;
    }

    let active = true;
    let objectUrl: string | null = null;
    setImageLoading(true);

    getDemoImage(popup.imageId)
      .then((blob) => {
        if (!active) return;
        if (!blob || !blob.type.startsWith("image/")) {
          setImageUrl(null);
          setImageLoading(false);
          return;
        }
        objectUrl = URL.createObjectURL(blob);
        setImageUrl(objectUrl);
        setImageLoading(false);
      })
      .catch(() => {
        if (active) {
          setImageUrl(null);
          setImageLoading(false);
        }
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [visible, popup?.imageId]);

  if (!import.meta.env.DEV || !visible || !popup) return null;

  const isBottomRight = popup.position === "bottom-right";

  return (
    <div
      role="dialog"
      aria-modal={!isBottomRight}
      aria-label={popup.title}
      className={`fixed inset-0 z-[120] flex p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6 ${
        isBottomRight
          ? "pointer-events-none items-end justify-end"
          : "items-center justify-center bg-black/70 backdrop-blur-xs"
      }`}
    >
      <PopupDisplayCard
        popup={popup}
        imageUrl={imageUrl}
        imageLoading={imageLoading}
        badgeLabel="Prévia local (DEV)"
        interactive
        onClose={() => setVisible(false)}
      />
    </div>
  );
}
