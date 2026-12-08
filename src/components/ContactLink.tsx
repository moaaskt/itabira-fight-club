import type { ReactNode } from "react";
import { ArrowUpRight, Instagram, MessageCircle } from "lucide-react";

import { analytics } from "@/lib/analytics";
import { getContactDestination } from "@/lib/contact";
import { cn } from "@/lib/utils";

import { Button } from "./ui/button";

type ContactLinkProps = {
  children: ReactNode;
  source: string;
  message?: string;
  variant?: "default" | "hero" | "outline" | "secondary" | "ghost" | "steel";
  size?: "default" | "sm" | "lg";
  className?: string;
  showArrow?: boolean;
  onBeforeTrack?: () => void;
};

export function ContactLink({
  children,
  source,
  message,
  variant = "hero",
  size = "lg",
  className,
  showArrow = true,
  onBeforeTrack,
}: ContactLinkProps) {
  const destination = getContactDestination(message);
  const isWhatsApp = destination.channel === "whatsapp";

  function handleClick() {
    onBeforeTrack?.();
    if (isWhatsApp) analytics.whatsappClick(source);
    else analytics.instagramClick(source);
  }

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={destination.href}
        target="_blank"
        rel="noreferrer"
        onClick={handleClick}
        data-contact-channel={destination.channel}
        aria-label={`${typeof children === "string" ? children : "Fale com a escola"} — ${
          isWhatsApp ? "abre o WhatsApp" : "abre o Instagram oficial"
        }`}
      >
        {isWhatsApp ? <MessageCircle aria-hidden="true" /> : <Instagram aria-hidden="true" />}
        <span>{children}</span>
        {showArrow && <ArrowUpRight aria-hidden="true" className="transition-transform group-hover:translate-x-1" />}
      </a>
    </Button>
  );
}

export function ContactAvailabilityNote({ className }: { className?: string }) {
  const destination = getContactDestination();
  if (destination.channel === "whatsapp") return null;

  return (
    <p className={cn("max-w-md text-xs leading-5 text-muted-foreground", className)}>
      WhatsApp em configuração. Enquanto isso, os botões de contato abrem o Instagram oficial da escola.
    </p>
  );
}
