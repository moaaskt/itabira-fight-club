import { ArrowUpRight, Instagram } from "lucide-react";

import { professor, siteConfig } from "@/content/site";
import { analytics } from "@/lib/analytics";

import { Reveal } from "../Reveal";
import { TemporaryImage } from "../TemporaryImage";

export function ProfessorSection() {
  return (
    <section id="professor" aria-labelledby="professor-title" className="section-pad overflow-hidden bg-secondary">
      <div className="section-shell">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="relative lg:col-span-5">
            <div className="relative ml-0 md:ml-8">
              <TemporaryImage
                src={professor.image}
                alt="Placeholder temporário de um instrutor não identificável, fotografado de costas; substituir por foto real do professor Jefferson Liu"
                label="FOTO DO PROFESSOR · PLACEHOLDER"
                width="1152"
                height="1440"
                loading="lazy"
                wrapperClassName="aspect-[4/5]"
              />
              <span className="editorial-title absolute -left-4 top-8 -rotate-90 text-sm tracking-[0.25em] text-muted-foreground md:-left-14" aria-hidden="true">
                CONHECIMENTO · RESPEITO
              </span>
            </div>
            <span className="editorial-title pointer-events-none absolute -bottom-10 -right-4 -z-0 text-[8rem] text-foreground/5 md:text-[12rem]" aria-hidden="true">
              JL
            </span>
          </Reveal>

          <div className="relative z-10 lg:col-span-7">
            <Reveal direction="right">
              <div className="mb-6 flex items-center gap-4">
                <span className="red-line" aria-hidden="true" />
                <p className="technical-label text-primary">PROFESSOR</p>
              </div>
              <h2 id="professor-title" className="editorial-title text-[clamp(4rem,8vw,8rem)]">
                {professor.name}
              </h2>
              <p className="technical-label mt-4 text-muted-foreground">{professor.role}</p>
              <p className="editorial-title mt-10 max-w-2xl text-2xl leading-tight text-foreground md:text-4xl">
                {professor.intro}
              </p>
              <div className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                {professor.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="technical-label mt-5 text-primary">HISTÓRIA E TRAJETÓRIA</p>
            </Reveal>

            <Reveal delay={0.12}>
              <dl className="mt-10 grid border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-border">
                {professor.highlights.map((field) => (
                  <div
                    key={field.title}
                    className="border-b border-border py-5 last:border-b-0 sm:border-b-0 sm:px-5 sm:first:pl-0 sm:last:pr-0"
                  >
                    <dt className="technical-label leading-5 text-foreground">{field.title}</dt>
                    <dd className="mt-3 space-y-2 text-xs leading-5 text-muted-foreground">
                      {field.items.map((item) => (
                        <p key={item}>{item}</p>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={siteConfig.professorInstagramUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => analytics.instagramClick("professor_personal_profile")}
                className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
              >
                <Instagram className="size-4 text-primary" aria-hidden="true" />
                Instagram pessoal do professor
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
