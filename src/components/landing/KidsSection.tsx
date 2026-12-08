import { HeartHandshake, ShieldCheck, Users } from "lucide-react";

import { kids } from "@/content/site";
import { analytics } from "@/lib/analytics";

import { ContactLink } from "../ContactLink";
import { Reveal } from "../Reveal";
import { TemporaryImage } from "../TemporaryImage";

const values = [
  { icon: ShieldCheck, label: "ACOMPANHAMENTO RESPONSÁVEL" },
  { icon: HeartHandshake, label: "RESPEITO E CONFIANÇA" },
  { icon: Users, label: "CONVIVÊNCIA E DESENVOLVIMENTO" },
];

export function KidsSection() {
  return (
    <section id="infantil" aria-labelledby="kids-title" className="bg-foreground text-background">
      <div className="grid lg:min-h-[48rem] lg:grid-cols-2">
        <Reveal direction="left" className="relative min-h-[24rem] lg:min-h-full">
          <TemporaryImage
            src={kids.image}
            alt="Placeholder temporário: crianças não identificáveis, vistas de costas, durante uma atividade esportiva"
            label="PLACEHOLDER TEMPORÁRIO · SUBSTITUIR POR FOTO AUTORIZADA"
            width="1472"
            height="1104"
            loading="lazy"
            wrapperClassName="absolute inset-0 h-full min-h-[24rem]"
            className="object-center"
          />
          <span className="editorial-title absolute bottom-5 right-5 text-7xl text-background/20 md:text-9xl" aria-hidden="true">
            KIDS
          </span>
        </Reveal>

        <div className="section-pad flex items-center">
          <Reveal direction="right" className="mx-auto w-full max-w-xl px-6 md:px-12 lg:px-16">
            <div className="mb-6 flex items-center gap-4">
              <span className="red-line" aria-hidden="true" />
              <p className="technical-label text-primary">FORMAÇÃO INFANTIL</p>
            </div>
            <h2 id="kids-title" className="editorial-title text-[clamp(3rem,5.5vw,6rem)]">
              {kids.title}
            </h2>
            <p className="mt-7 text-base leading-7 text-background/70 md:text-lg md:leading-8">{kids.description}</p>

            <ul className="mt-8 divide-y divide-background/15 border-y border-background/15">
              {values.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-4 py-4">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <span className="technical-label text-background">{label}</span>
                </li>
              ))}
            </ul>

            <ContactLink
              source="kids_section"
              message="Olá! Quero conhecer as aulas infantis da Meu Treino Diário."
              className="mt-8 w-full sm:w-auto"
              onBeforeTrack={analytics.kidsCtaClick}
            >
              Quero conhecer as aulas infantis
            </ContactLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
