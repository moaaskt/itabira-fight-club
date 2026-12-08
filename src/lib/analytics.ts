export type AnalyticsEvent =
  | "whatsapp_click"
  | "instagram_click"
  | "modality_cta_click"
  | "kids_section_cta_click"
  | "location_click";

type EventProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

function measurementId(): string {
  return import.meta.env["VITE_GA_MEASUREMENT_ID"]?.trim() ?? "";
}

export function initAnalytics(): void {
  const id = measurementId();
  if (!id || initialized || typeof window === "undefined" || typeof document === "undefined") return;

  initialized = true;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

export function trackEvent(name: AnalyticsEvent, properties: EventProperties = {}): void {
  if (!measurementId() || typeof window === "undefined") return;
  initAnalytics();
  window.gtag?.("event", name, properties);
}

export const analytics = {
  whatsappClick: (source: string) => trackEvent("whatsapp_click", { source }),
  instagramClick: (source: string) => trackEvent("instagram_click", { source }),
  modalityCtaClick: (modality: string) => trackEvent("modality_cta_click", { modality }),
  kidsCtaClick: () => trackEvent("kids_section_cta_click", { source: "kids_section" }),
  locationClick: () => trackEvent("location_click", { source: "location_section" }),
};
