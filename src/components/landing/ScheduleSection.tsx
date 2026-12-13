import { schedule } from "@/content/site";
import { cn } from "@/lib/utils";

import { ContactAvailabilityNote, ContactLink } from "../ContactLink";
import { Reveal } from "../Reveal";

export function ScheduleSection() {
  return (
    <section
      id="horarios"
      aria-labelledby="schedule-title"
      className="section-pad relative overflow-hidden border-t border-border bg-ink"
    >
      <div
        className="technical-grid pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
      />
      <span
        className="text-outline editorial-title pointer-events-none absolute -bottom-10 right-0 hidden text-[13rem] leading-none opacity-30 xl:block"
        aria-hidden="true"
      >
        GRADE
      </span>

      <div className="section-shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <Reveal direction="left" className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="mb-6 flex items-center gap-4">
              <span className="red-line" aria-hidden="true" />
              <p className="technical-label text-primary">{schedule.eyebrow}</p>
            </div>

            <h2
              id="schedule-title"
              className="editorial-title text-[clamp(2.75rem,5.2vw,5rem)] leading-[1.16] text-foreground"
            >
              <span className="block">{schedule.titleLineOne}</span>
              <span className="block text-primary">{schedule.titleHighlight}</span>
              <span className="block">{schedule.titleLineThree}</span>
            </h2>

            <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              {schedule.description}
            </p>

            <p className="technical-label mt-7 border-l-2 border-primary pl-4 text-muted-foreground">
              {schedule.summaryLabel}
            </p>

            <div className="mt-8">
              <ContactLink
                source="schedule_section"
                message={schedule.ctaMessage}
                className="w-full whitespace-normal text-center sm:w-auto sm:whitespace-nowrap"
              >
                {schedule.ctaLabel}
              </ContactLink>
              <ContactAvailabilityNote className="mt-4" />
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 md:items-start lg:col-span-8">
            {schedule.groups.map((group) => (
              <Reveal
                key={group.id}
                direction="up"
                className={cn("min-w-0", group.id === "terca-quinta" && "md:row-span-2")}
              >
                <article
                  aria-labelledby={`schedule-group-${group.id}`}
                  className="border border-border border-t-2 border-t-primary bg-card/90"
                >
                  <header className="flex items-start justify-between gap-4 border-b border-border px-4 py-5 sm:px-6">
                    <div>
                      <p className="technical-label text-primary">{group.shortLabel}</p>
                      <h3
                        id={`schedule-group-${group.id}`}
                        className="editorial-title mt-2 text-3xl text-foreground sm:text-4xl"
                      >
                        {group.days}
                      </h3>
                    </div>
                    <span
                      className="editorial-title shrink-0 text-3xl text-foreground/20 sm:text-4xl"
                      aria-hidden="true"
                    >
                      {group.index}
                    </span>
                  </header>

                  <ul className="divide-y divide-border">
                    {group.slots.map((slot) => (
                      <li
                        key={`${group.id}-${slot.time}-${slot.modality}`}
                        className="grid min-h-14 grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3 px-4 py-3.5 sm:grid-cols-[5.25rem_minmax(0,1fr)] sm:gap-4 sm:px-6 sm:py-4"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="h-4 w-0.5 shrink-0 bg-primary" aria-hidden="true" />
                          <time className="editorial-title text-2xl tracking-wide text-foreground tabular-nums sm:text-3xl">
                            {slot.time}
                          </time>
                        </div>
                        <span className="min-w-0 font-body text-sm font-semibold uppercase tracking-[0.06em] text-foreground/90 sm:text-base">
                          {slot.modality}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
