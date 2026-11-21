"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { heroTone, mainNav } from "@/content/navigation";
import { site } from "@/content/site";
import { cn, pad } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    setScrolled(y > 24);
    if (y < 160) setHidden(false);
    else if (delta > 6) setHidden(true);
    else if (delta < -6) setHidden(false);
    lastY.current = y;
  });

  // Lock scroll, make the page inert and listen for Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const outside = [document.getElementById("main"), document.getElementById("site-footer")];
    document.body.style.overflow = "hidden";
    outside.forEach((el) => el?.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      outside.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  // Unknown routes render the (dark) 404 page.
  const darkHero = (heroTone[pathname] ?? "dark") === "dark";
  const lightText = open || scrolled || darkHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out-expo",
        hidden && !open && "-translate-y-full",
      )}
    >
      <div
        className={cn(
          "transition-colors duration-500",
          scrolled && !open
            ? "dark-surface border-b border-paper/10 bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent",
          lightText ? "dark-surface text-paper" : "text-ink",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-6 md:h-20">
          <Logo onClick={close} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.8125rem] font-medium tracking-tight transition-colors",
                        active
                          ? lightText
                            ? "bg-paper/10 text-paper"
                            : "bg-ink/[0.06] text-ink"
                          : lightText
                            ? "text-paper/70 hover:text-paper"
                            : "text-ink/65 hover:text-ink",
                      )}
                    >
                      {active && <span aria-hidden className="size-1.5 rounded-full bg-iris" />}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink
              href={site.joinHref}
              variant={lightText ? "light" : "dark"}
              className="hidden sm:inline-flex"
            >
              Join E-Cell
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={cn(
                "grid size-11 place-items-center rounded-full border transition-colors lg:hidden",
                lightText ? "border-paper/25 hover:bg-paper/10" : "border-ink/20 hover:bg-ink/5",
              )}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Scroll progress */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className={cn("h-px origin-left bg-lavender", !scrolled && "opacity-0")}
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="dark-surface fixed inset-0 -z-10 flex flex-col overflow-y-auto bg-ink text-paper lg:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute -right-32 top-1/3 size-96 rounded-full bg-iris/30 blur-[100px]" />
            <nav aria-label="Mobile" className="container-x relative flex-1 pt-28">
              <ul className="border-t border-paper/10">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.15 + i * 0.04 }}
                      className="border-b border-paper/10"
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-3.5"
                      >
                        <span className="font-mono text-xs text-muted-dark">{pad(i + 1)}</span>
                        <span
                          className={cn(
                            "font-display text-[2.25rem] font-medium leading-none tracking-[-0.04em] transition-colors sm:text-5xl",
                            active ? "text-lavender" : "group-hover:text-lavender",
                          )}
                        >
                          {item.label}
                        </span>
                        {active && <span className="accent ml-auto text-lg text-lavender">you are here</span>}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="container-x relative flex flex-wrap items-center justify-between gap-6 py-8"
            >
              <ButtonLink href={site.joinHref} variant="light" onClick={close}>
                Join E-Cell
              </ButtonLink>
              <SocialLinks links={site.socials} tone="dark" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
