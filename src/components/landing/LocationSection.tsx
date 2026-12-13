import { ArrowUpRight, MapPin } from "lucide-react";

import { siteConfig } from "@/content/site";
import { analytics } from "@/lib/analytics";

import { Reveal } from "../Reveal";
import { Button } from "../ui/button";

export function LocationSection() {
  return (
    <section
      id="localizacao"
      aria-labelledby="location-title"
      className="border-y border-border bg-secondary"
    >
      <div className="grid lg:grid-cols-2">
        <div className="section-pad flex items-center">
          <Reveal direction="left" className="mx-auto w-full max-w-xl px-6 md:px-12 lg:px-16">
            <div className="mb-6 flex items-center gap-4">
              <span className="red-line" aria-hidden="true" />
              <p className="technical-label text-primary">LOCALIZAÇÃO ATUAL</p>
            </div>
            <h2 id="location-title" className="editorial-title text-[clamp(3.25rem,5.8vw,6.5rem)]">
              ONDE TREINAMOS EM ITABIRA.
            </h2>
            <p className="mt-7 text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              A Meu Treino Diário atende no Bairro Amazonas, em Itabira. Confira o endereço abaixo
              ou abra a rota direta no Google Maps.
            </p>

            <address className="mt-9 border-l-2 border-primary pl-5 not-italic">
              <span className="technical-label flex items-center gap-2 text-foreground">
                <MapPin className="size-4 text-primary" aria-hidden="true" /> ENDEREÇO ATUAL
              </span>
              <span className="mt-4 block font-display text-2xl uppercase leading-tight text-foreground md:text-3xl">
                {siteConfig.address.street}
              </span>
              <span className="mt-2 block text-sm leading-6 text-muted-foreground">
                {siteConfig.address.neighborhood} · {siteConfig.address.city} —{" "}
                {siteConfig.address.state}
                {siteConfig.address.postalCode && (
                  <>
                    <br />
                    CEP {siteConfig.address.postalCode}
                  </>
                )}
              </span>
            </address>

            <Button asChild size="lg" className="mt-8">
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noreferrer"
                onClick={analytics.locationClick}
              >
                ABRIR NO GOOGLE MAPS <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </Reveal>
        </div>

        <Reveal
          direction="right"
          className="relative min-h-[26rem] border-t border-border lg:min-h-full lg:border-l lg:border-t-0"
        >
          <iframe
            title="Mapa da localização atual da Escola de Lutas Meu Treino Diário em Itabira"
            src={siteConfig.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full grayscale contrast-125 opacity-75"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-secondary to-transparent"
            aria-hidden="true"
          />
        </Reveal>
      </div>
    </section>
  );
}
