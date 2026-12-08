import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  number?: string;
  id?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  number,
  id,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("relative", align === "center" && "text-center", className)}>
      <div className={cn("mb-6 flex items-center gap-4", align === "center" && "justify-center")}>
        <span className="red-line" aria-hidden="true" />
        <p className="technical-label text-primary">{eyebrow}</p>
        {number && <span className="technical-label ml-auto text-muted-foreground">/{number}</span>}
      </div>
      <h2 id={id} className="editorial-title text-balance text-[clamp(2.75rem,6vw,6.5rem)]">{title}</h2>
      {description && (
        <p
          className={cn(
            "mt-7 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
