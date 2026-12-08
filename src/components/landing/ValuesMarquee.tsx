import { useEffect, useRef } from "react";

const words = ["DISCIPLINA", "RESPEITO", "SUPERAÇÃO"] as const;
const SEQUENCE_REPEATS = 6;
const repeatedWords = Array.from({ length: SEQUENCE_REPEATS }, () => words).flat();

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {repeatedWords.map((word, index) => (
        <div key={`${word}-${index}`} className="flex shrink-0 items-center">
          <span className="editorial-title shrink-0 px-7 text-4xl text-foreground select-none md:px-12 md:text-6xl">
            {word}
          </span>
          <span className="size-2.5 shrink-0 bg-primary md:size-3" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

export function ValuesMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.style.animationPlayState = "paused";
      return;
    }

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry?.isIntersecting ? "running" : "paused";
      },
      { threshold: 0 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="valores"
      aria-label="Valores da escola: disciplina, respeito e superação"
      className="relative overflow-hidden border-y border-border bg-ink py-6 md:py-8"
    >
      <p className="sr-only">Disciplina, respeito e superação.</p>

      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-ink to-transparent md:w-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-ink to-transparent md:w-20"
        aria-hidden="true"
      />

      <div ref={trackRef} aria-hidden="true" className="animate-marquee flex shrink-0 items-center">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </section>
  );
}
