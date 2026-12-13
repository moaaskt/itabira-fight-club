import { ArrowUpRight, Instagram } from "lucide-react";

import { galleryItems, siteConfig } from "@/content/site";
import { analytics } from "@/lib/analytics";

import { ContactAvailabilityNote, ContactLink } from "../ContactLink";
import { Reveal } from "../Reveal";
import { Button } from "../ui/button";

export function ContactSection() {
  const backgroundImage = galleryItems[1]?.image;

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-background"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {backgroundImage && (
          <img
            src={backgroundImage}
            alt=""
            loading="lazy"
            decoding="async"
            width="1472"
            height="1104"
            className="image-grade h-full w-full object-cover object-center opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />
      </div>
      <div className="technical-grid absolute inset-0 opacity-30" aria-hidden="true" />

      <div className="section-shell section-pad relative z-10">
        <Reveal>
          <div className="mb-8 flex items-center gap-4">
            <span className="red-line" aria-hidden="true" />
            <p className="technical-label text-primary">SEU PRÓXIMO PASSO</p>
          </div>
          <h2
            id="contact-title"
            className="editorial-title max-w-6xl text-[clamp(4rem,9.5vw,10rem)]"
          >
            Venha fazer parte do <span className="text-primary">nosso time.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="mt-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              Quer conhecer a academia ou consultar os horários? Fale com a nossa equipe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ContactLink
                source="final_contact"
                message="Olá! Quero começar a treinar na Meu Treino Diário."
              >
                QUERO COMEÇAR A TREINAR
              </ContactLink>
              <Button asChild variant="outline" size="lg">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => analytics.instagramClick("final_contact")}
                >
                  <Instagram aria-hidden="true" /> INSTAGRAM DA ESCOLA{" "}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <ContactAvailabilityNote className="mt-5" />
          </div>
          <p className="technical-label max-w-xs border-l-2 border-primary pl-5 leading-5 text-muted-foreground lg:text-right lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-5">
            DISCIPLINA · RESPEITO · SUPERAÇÃO
          </p>
        </Reveal>
      </div>
    </section>
  );
}
