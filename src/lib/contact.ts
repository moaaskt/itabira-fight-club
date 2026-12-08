import { siteConfig } from "@/content/site";

export type ContactChannel = "whatsapp" | "instagram";

export type ContactDestination = {
  channel: ContactChannel;
  href: string;
};

export function normalizeWhatsAppNumber(value: string): string {
  return value.replace(/\D/g, "");
}

export function isConfiguredWhatsAppNumber(value: string): boolean {
  const digits = normalizeWhatsAppNumber(value);
  // Brasil com código do país: 55 + DDD (2) + telefone (8 ou 9).
  return /^55\d{10,11}$/.test(digits);
}

export function buildWhatsAppUrl(message: string, value: string = siteConfig.whatsappNumber): string | null {
  if (!isConfiguredWhatsAppNumber(value)) return null;
  const digits = normalizeWhatsAppNumber(value);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getContactDestination(message = "Olá! Quero saber mais sobre as aulas."): ContactDestination {
  const whatsappUrl = buildWhatsAppUrl(message);
  if (whatsappUrl) return { channel: "whatsapp", href: whatsappUrl };
  return { channel: "instagram", href: siteConfig.instagramUrl };
}
