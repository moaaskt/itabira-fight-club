import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

import logoTreino from "@/assets/logo-treino.svg";
import { navigation } from "@/content/site";
import { cn } from "@/lib/utils";

import { ContactLink } from "./ContactLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusableElements = () => {
      const container = mobileNavRef.current;
      if (!container) return [];
      return Array.from(
        container.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
    };

    const rafId = window.requestAnimationFrame(() => {
      const focusables = getFocusableElements();
      focusables[0]?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusables = getFocusableElements();
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !mobileNavRef.current?.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !mobileNavRef.current?.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-border bg-background/95 backdrop-blur-xl"
          : "border-transparent bg-background/20",
      )}
    >
      <div className="section-shell flex h-[4.75rem] items-center justify-between gap-6 md:h-20">
        <a
          href="#inicio"
          aria-label="Meu Treino Diário — voltar ao início"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src={logoTreino}
            alt="Meu Treino Diário — Escola de Lutas"
            className="h-14 w-auto object-contain md:h-16"
          />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 xl:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:block">
          <ContactLink source="header" size="sm" showArrow={false}>
            QUERO TREINAR
          </ContactLink>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex size-11 items-center justify-center border border-border text-foreground xl:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={mobileNavRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="h-[calc(100svh-4.75rem)] border-t border-border bg-background md:h-[calc(100svh-5rem)] xl:hidden"
          >
            <nav
              aria-label="Navegação móvel"
              className="section-shell flex h-full flex-col overflow-y-auto overscroll-contain pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))]"
            >
              <div className="flex flex-col">
                {navigation.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * index }}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between border-b border-border py-4 font-display text-3xl uppercase tracking-wide text-foreground"
                  >
                    {item.label}
                    <ArrowUpRight
                      className="text-primary transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto pt-8">
                <ContactLink
                  source="mobile_menu"
                  className="w-full max-w-full whitespace-normal px-5 text-center sm:whitespace-nowrap sm:px-7"
                  onBeforeTrack={() => setOpen(false)}
                >
                  QUERO COMEÇAR A TREINAR
                </ContactLink>
                <p className="technical-label mt-6 text-center text-muted-foreground">
                  ITABIRA · MINAS GERAIS
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
