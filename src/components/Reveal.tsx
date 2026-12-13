import { useEffect, useRef, type ReactNode } from "react";

import { ensureScrollTrigger, gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
};

export function Reveal({ children, className, delay = 0, direction = "up" }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let initialized = false;
    let context: gsap.Context | null = null;
    let observer: IntersectionObserver | null = null;

    const initReveal = () => {
      if (initialized) return;
      initialized = true;
      observer?.disconnect();

      ensureScrollTrigger();
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      const x =
        !isMobile && direction === "left" ? -24 : !isMobile && direction === "right" ? 24 : 0;
      const y = direction === "up" || isMobile ? 24 : 0;

      const rect = element.getBoundingClientRect();
      const alreadyPassedTrigger = rect.top <= window.innerHeight * 0.88;

      context = gsap.context(() => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, x, y },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 0.6,
            delay,
            ease: "power3.out",
            ...(alreadyPassedTrigger
              ? {}
              : { scrollTrigger: { trigger: element, start: "top 88%", once: true } }),
          },
        );
      }, element);
    };

    if (typeof IntersectionObserver === "undefined") {
      initReveal();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            initReveal();
          }
        },
        { rootMargin: "200px 0px", threshold: 0 },
      );
      observer.observe(element);
    }

    return () => {
      observer?.disconnect();
      context?.revert();
    };
  }, [delay, direction]);

  return (
    <div ref={elementRef} className={cn(className)}>
      {children}
    </div>
  );
}
