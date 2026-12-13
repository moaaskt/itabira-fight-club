import { storyTimeline } from "@/content/site";

import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function StorySection() {
  return (
    <section
      id="historia"
      aria-labelledby="story-title"
      className="section-pad relative overflow-hidden bg-background"
    >
      <div className="section-shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                id="story-title"
                eyebrow="NOSSA HISTÓRIA"
                title="UMA HISTÓRIA CONSTRUÍDA TREINO APÓS TREINO."
                number="02"
                className="[&_h2]:leading-[1.12]"
              />
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
                  A história da escola é feita pelos treinos diários, seminários, graduações e
                  campeonatos em Itabira. Os registros e datas estão sendo reunidos aqui com o
                  acervo da academia.
                </p>
                <p className="technical-label mt-8 border-l-2 border-primary pl-4 text-muted-foreground">
                  DATAS E REGISTROS HISTÓRICOS EM ATUALIZAÇÃO
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ol className="border-l border-border">
              {storyTimeline.map((item, index) => (
                <li
                  key={item.title}
                  className="relative border-b border-border py-8 pl-8 first:pt-0 last:border-b-0 last:pb-0 md:py-10 md:pl-12"
                >
                  <span
                    className={`absolute -left-[5px] size-2.5 bg-primary ${index === 0 ? "top-1" : "top-9 md:top-11"}`}
                    aria-hidden="true"
                  />
                  <Reveal delay={index * 0.04}>
                    <div className="flex items-start justify-between gap-4">
                      <p className="technical-label text-primary">
                        CAPÍTULO {String(index + 1).padStart(2, "0")}
                      </p>
                      {item.date && (
                        <time className="technical-label text-muted-foreground">{item.date}</time>
                      )}
                    </div>
                    <h3 className="editorial-title mt-3 text-3xl md:text-4xl">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                      {item.text}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <span
        className="text-outline editorial-title pointer-events-none absolute -bottom-8 left-0 -z-0 text-[24vw] leading-none opacity-30"
        aria-hidden="true"
      >
        MTD
      </span>
    </section>
  );
}
