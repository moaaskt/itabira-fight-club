import { useEffect, useRef } from "react";

const words = ["DISCIPLINA", "RESPEITO", "SUPERAÇÃO"];

function MarqueeSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <div key={word} className="flex shrink-0 items-center">
          <span className="editorial-title px-7 text-4xl text-foreground md:px-12 md:text-6xl">{word}</span>
          <span className="size-2.5 bg-primary md:size-3" aria-hidden="true" />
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
    <section ref={sectionRef} id="valores" aria-label="Disciplina, respeito e superação" className="overflow-hidden border-y border-border bg-secondary py-6 md:py-8">
      <div ref={trackRef} className="animate-marquee flex">
        <MarqueeSet />
        <MarqueeSet hidden />
      </div>
    </section>
  );
}
