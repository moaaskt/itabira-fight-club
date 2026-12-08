import { Instagram, MessageCircle } from "lucide-react";

import { analytics } from "@/lib/analytics";
import { getContactDestination } from "@/lib/contact";

export function FloatingContact() {
  const destination = getContactDestination("Olá! Quero saber mais sobre os treinos da Meu Treino Diário.");
  const isWhatsApp = destination.channel === "whatsapp";

  return (
    <a
      href={destination.href}
      target="_blank"
      rel="noreferrer"
      onClick={() => (isWhatsApp ? analytics.whatsappClick("floating_button") : analytics.instagramClick("floating_button"))}
      aria-label={isWhatsApp ? "Falar com a escola pelo WhatsApp" : "Falar com a escola pelo Instagram oficial"}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-40 inline-flex min-h-12 items-center gap-2 border border-primary-foreground/20 bg-primary px-4 font-display text-sm uppercase tracking-wider text-primary-foreground shadow-brand transition-transform duration-150 active:scale-[0.97] pointer-fine:hover:-translate-y-1 md:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:right-6"
    >
      {isWhatsApp ? <MessageCircle className="size-5" aria-hidden="true" /> : <Instagram className="size-5" aria-hidden="true" />}
      <span className="hidden sm:inline">{isWhatsApp ? "WhatsApp" : "Fale com a escola"}</span>
    </a>
  );
}
