import type { ImgHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type TemporaryImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  label?: string;
  wrapperClassName?: string;
};

export function TemporaryImage({
  label,
  decoding = "async",
  wrapperClassName,
  className,
  alt,
  ...props
}: TemporaryImageProps) {
  return (
    <span className={cn("relative block overflow-hidden bg-secondary", wrapperClassName)}>
      <img {...props} decoding={decoding} alt={alt} className={cn("image-grade h-full w-full object-cover", className)} />
      {label && (
        <span className="absolute bottom-3 left-3 z-10 border border-foreground/25 bg-background/85 px-2.5 py-1.5 font-body text-[0.55rem] font-bold tracking-[0.16em] text-foreground backdrop-blur-sm">
          {label}
        </span>
      )}
    </span>
  );
}
