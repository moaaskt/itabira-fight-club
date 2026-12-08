import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { hero } from "@/content/site";

import { ContactAvailabilityNote, ContactLink } from "../ContactLink";
import { Button } from "../ui/button";

export function Hero() {
  const imageRef = useRef<HTMLImageElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    const section = sectionRef.current;
    if (!image || !section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.to(image, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.7 },
      });
    }, section);
    return () => context.revert();
  }, []);

  const lineTransition = { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section ref={sectionRef} id="inicio" aria-labelledby="hero-title" className="relative min-h-svh overflow-hidden bg-background">
      <div className="absolute inset-0" aria-hidden="true">
        <img
          ref={imageRef}
          src={hero.image}
          alt=""
          width="1792"
          height="1008"
          fetchPriority="high"
          className="image-grade h-[112%] w-full scale-[1.03] object-cover object-[64%_center] md:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/75 to-background/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/55" />
      </div>

      <div className="technical-grid absolute inset-y-0 right-0 hidden w-1/3 opacity-40 lg:block" aria-hidden="true" />
      <span className="technical-label absolute bottom-7 right-6 z-10 border border-foreground/20 bg-background/70 px-2 py-1 text-[0.5rem] text-muted-foreground md:right-10">
        IMAGEM ILUSTRATIVA TEMPORÁRIA
      </span>

      <div className="section-shell relative z-10 flex min-h-svh flex-col justify-end pb-16 pt-32 md:pb-20 md:pt-36">
        <div className="max-w-6xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="red-line" aria-hidden="true" />
            <p className="technical-label text-foreground">{hero.eyebrow}</p>
          </motion.div>

          <h1 id="hero-title" className="editorial-title text-[clamp(3.6rem,8.5vw,8.8rem)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ ...lineTransition, delay: 0.2 }}
              >
                {hero.titleLineOne}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-primary"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ ...lineTransition, delay: 0.3 }}
              >
                {hero.titleLineTwo}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ ...lineTransition, delay: 0.4 }}
              >
                {hero.titleLineThree}
              </motion.span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-7 grid gap-8 md:grid-cols-[minmax(0,32rem)_auto] md:items-end md:justify-between lg:max-w-5xl"
          >
            <p className="max-w-md text-base leading-7 text-foreground/80 md:text-lg">{hero.description}</p>
            <div className="hidden items-center gap-2 text-muted-foreground md:flex">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              <span className="technical-label">ITABIRA · MINAS GERAIS</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.88 }}
            className="mt-8"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ContactLink source="hero" message="Olá! Quero começar a treinar na Meu Treino Diário.">
                QUERO COMEÇAR A TREINAR
              </ContactLink>
              <Button asChild variant="outline" size="lg">
                <a href="#historia">
                  CONHEÇA NOSSA ESCOLA
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <ContactAvailabilityNote className="mt-4" />
          </motion.div>
        </div>

        <motion.a
          href="#valores"
          aria-label="Rolar para conhecer os valores da escola"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.25 }}
          className="absolute bottom-5 right-0 hidden size-11 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary lg:flex"
        >
          <ArrowDown aria-hidden="true" className="size-4" />
        </motion.a>
      </div>
    </section>
  );
}
