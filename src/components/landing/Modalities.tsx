import { modalities } from "@/content/site";
import { analytics } from "@/lib/analytics";
import { cn } from "@/lib/utils";

import { ContactLink } from "../ContactLink";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import { TemporaryImage } from "../TemporaryImage";

export function Modalities() {
  return (
    <section
      id="modalidades"
      aria-labelledby="modalities-title"
      className="section-pad relative overflow-hidden"
    >
      <span
        className="text-outline editorial-title pointer-events-none absolute -right-4 top-16 hidden text-[13rem] leading-none opacity-40 xl:block"
        aria-hidden="true"
      >
        LUTA
      </span>
      <div className="section-shell relative">
        <SectionHeading
          id="modalities-title"
          eyebrow="ESCOLHA SEU CAMINHO"
          title="QUATRO MODALIDADES. UMA MESMA ENTREGA."
          description="Muay Thai, Jiu-Jitsu Adulto, Jiu-Jitsu Kids e Boxe divulgados pela escola. Consulte diretamente a equipe para conhecer as aulas e tirar suas dúvidas."
          number="01"
        />

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {modalities.map((modality, index) => (
            <article
              key={modality.id}
              aria-labelledby={`${modality.id}-title`}
              className="group grid items-center gap-8 border-t border-border pt-8 md:gap-12 lg:grid-cols-12 lg:pt-10"
            >
              <Reveal
                direction={index % 2 === 0 ? "left" : "right"}
                className={cn("lg:col-span-7", index % 2 === 1 && "lg:order-2")}
              >
                <div className="relative">
                  <TemporaryImage
                    src={modality.image}
                    alt={modality.alt}
                    width="1152"
                    height="1440"
                    loading="lazy"
                    wrapperClassName="clip-editorial aspect-[16/10] md:aspect-[16/9]"
                    className={cn(
                      "transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] pointer-fine:group-hover:scale-[1.025]",
                      modality.position,
                    )}
                  />
                  <span
                    className="editorial-title absolute -bottom-5 right-4 text-7xl text-foreground/90 md:-bottom-8 md:right-8 md:text-9xl"
                    aria-hidden="true"
                  >
                    {modality.number}
                  </span>
                </div>
              </Reveal>

              <Reveal
                direction={index % 2 === 0 ? "right" : "left"}
                className={cn("lg:col-span-5", index % 2 === 1 && "lg:order-1")}
              >
                <div className="lg:px-4">
                  <p className="technical-label mb-4 text-primary">{modality.kicker}</p>
                  <h3
                    id={`${modality.id}-title`}
                    className="editorial-title text-[clamp(3.25rem,6vw,6rem)]"
                  >
                    {modality.name}
                  </h3>
                  <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                    {modality.description}
                  </p>
                  <ContactLink
                    source={`modality_${modality.id}`}
                    message={`Olá! Quero consultar as aulas de ${modality.name} na Meu Treino Diário.`}
                    variant="steel"
                    className="mt-8"
                    onBeforeTrack={() => analytics.modalityCtaClick(modality.id)}
                  >
                    Consultar aulas
                  </ContactLink>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
