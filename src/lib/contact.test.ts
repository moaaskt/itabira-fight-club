import { describe, expect, it } from "vitest";

import { buildWhatsAppUrl, getContactDestination, isConfiguredWhatsAppNumber } from "./contact";

describe("Contact destination rules", () => {
  it("uses the official school Instagram while WhatsApp is not configured", () => {
    expect(getContactDestination().href).toBe("https://www.instagram.com/meutreinodiario_/");
    expect(getContactDestination().channel).toBe("instagram");
  });

  it("never creates a wa.me link for an empty or incomplete number", () => {
    expect(buildWhatsAppUrl("Olá", "")).toBeNull();
    expect(buildWhatsAppUrl("Olá", "31999999999")).toBeNull();
    expect(isConfiguredWhatsAppNumber("55 (31) 99999-9999")).toBe(true);
  });

  it("builds an encoded WhatsApp link from a full Brazilian number", () => {
    expect(buildWhatsAppUrl("Quero treinar", "55 (31) 99999-9999")).toBe(
      "https://wa.me/5531999999999?text=Quero%20treinar",
    );
  });

  it("does not expose MMA as an advertised modality", async () => {
    const { modalities } = await import("@/content/site");
    expect(modalities.map((modality) => modality.name)).toEqual([
      "MUAY THAI",
      "JIU-JITSU ADULTO",
      "JIU-JITSU KIDS",
      "BOXE",
    ]);
  });
});
