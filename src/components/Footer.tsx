import { ArrowUp, Instagram, MapPin } from "lucide-react";

import { navigation, siteConfig } from "@/content/site";
import { analytics } from "@/lib/analytics";

import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-ink">
      <div className="section-shell py-12 md:py-16">
        <div className="grid gap-10 border-b border-border pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a
              href="#inicio"
              aria-label="Meu Treino Diário — início"
              className="inline-flex items-center"
            >
              <BrandLogo className="h-24 md:h-28" />
            </a>
            <p className="mt-6 max-w-sm text-sm leading-6 text-muted-foreground">
              Disciplina, respeito e superação fazem parte de cada treino.
            </p>
            <p className="technical-label mt-6 text-primary">ESCOLA DE LUTAS EM ITABIRA · MG</p>
          </div>

          <div>
            <h2 className="technical-label text-foreground">NAVEGAÇÃO</h2>
            <nav
              aria-label="Navegação do rodapé"
              className="mt-5 flex flex-col items-start gap-1 md:gap-3"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground md:min-h-0 md:py-0"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="technical-label text-foreground">CONTATO E LOCALIZAÇÃO</h2>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => analytics.instagramClick("footer")}
              className="mt-4 inline-flex min-h-11 items-center gap-2 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground md:mt-5 md:min-h-0 md:py-0"
            >
              <Instagram className="size-4 text-primary" aria-hidden="true" /> @meutreinodiario_
            </a>
            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={analytics.locationClick}
              className="mt-3 flex min-h-11 items-start gap-2 py-2 text-sm leading-6 text-muted-foreground transition-colors hover:text-foreground md:mt-5 md:min-h-0 md:py-0"
            >
              <MapPin className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                {siteConfig.address.street}
                <br />
                {siteConfig.address.neighborhood}
                <br />
                {siteConfig.address.city} — {siteConfig.address.state}
              </span>
            </a>
            <p className="technical-label mt-4 text-primary">LOCALIZAÇÃO ATUAL</p>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted-foreground">
            © {new Date().getFullYear()} Escola de Lutas Meu Treino Diário.
          </p>
          <a
            href="#inicio"
            className="inline-flex min-h-11 items-center gap-2 self-start py-2.5 font-body text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground md:min-h-0 md:self-auto md:py-0"
          >
            Voltar ao topo <ArrowUp className="size-4 text-primary" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
