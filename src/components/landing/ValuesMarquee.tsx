import { useEffect, useRef } from "react";

const words = ["DISCIPLINA", "RESPEITO", "SUPERAÇÃO"] as const;
const repeatedWords = [...words, ...words];

function MarqueeHalf() {
  return (
    <div className="flex shrink-0 items-center">
      {repeatedWords.map((word, index) => (
        <div
          key={`${word}-${index}`}
          className="flex shrink-0 items-center text-[clamp(3.75rem,11vw,9.5rem)] leading-[0.98]"
        >
          <span className="editorial-title px-[0.38em] py-[0.08em] text-foreground select-none">
            {word}
          </span>
          <span
            className="h-[0.52em] w-[0.11em] shrink-0 -skew-x-[18deg] bg-primary"
            aria-hidden="true"
          />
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
      className="relative overflow-hidden border-y border-border bg-ink py-5 md:py-7"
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

      <div ref={trackRef} aria-hidden="true" className="animate-marquee flex items-center">
        <MarqueeHalf />
        <MarqueeHalf />
      </div>
    </section>
  );
}
