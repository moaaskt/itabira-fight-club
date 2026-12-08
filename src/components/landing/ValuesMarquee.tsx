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
  return (
    <section id="valores" aria-label="Disciplina, respeito e superação" className="overflow-hidden border-y border-border bg-secondary py-6 md:py-8">
      <div className="animate-marquee flex">
        <MarqueeSet />
        <MarqueeSet hidden />
      </div>
    </section>
  );
}
