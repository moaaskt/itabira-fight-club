import { cn } from "@/lib/utils";

type BrandLogoProps = {
  compact?: boolean;
  className?: string;
};

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        aria-hidden="true"
        className="h-10 w-11 shrink-0"
        viewBox="0 0 64 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9 25.5C5.5 19 7.5 8.5 14.5 5.5C20.5 3 26.5 7 27.5 13L28 25L24 38L11 40L5 34L9 25.5Z"
          fill="currentColor"
          className="text-primary"
        />
        <path d="M10 39L24 37L27 48L13 52L7 46L10 39Z" fill="currentColor" className="text-primary" />
        <path
          d="M55 25.5C58.5 19 56.5 8.5 49.5 5.5C43.5 3 37.5 7 36.5 13L36 25L40 38L53 40L59 34L55 25.5Z"
          fill="currentColor"
          className="text-primary"
        />
        <path d="M54 39L40 37L37 48L51 52L57 46L54 39Z" fill="currentColor" className="text-primary" />
        <path d="M12 40L23 39M11 44L24 42M13 48L24 45M52 40L41 39M53 44L40 42M51 48L40 45" stroke="currentColor" className="text-primary-foreground" strokeWidth="2" />
        <path d="M15 12C19 10 22 13 22 18M49 12C45 10 42 13 42 18" stroke="currentColor" className="text-primary-foreground/80" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] tracking-[0.035em] text-foreground">MEU TREINO</span>
        <span className="font-display text-[1.05rem] tracking-[0.16em] text-primary">DIÁRIO</span>
        {!compact && (
          <span className="mt-1 font-body text-[0.48rem] font-semibold tracking-[0.24em] text-muted-foreground">
            ESCOLA DE LUTAS
          </span>
        )}
      </span>
    </span>
  );
}
