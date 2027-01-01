"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EASE_OUT } from "@/components/motion/Reveal";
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
  const { scrollY } = useScroll();

  // Hide while scrolling down, show again when scrolling up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - lastY.current;
    setScrolled(y > 8);
    if (y < 160) setHidden(false);
    else if (delta > 8) setHidden(true);
    else if (delta < -8) setHidden(false);
    lastY.current = y;
  });

  // While the menu is open: lock scroll, make the page inert, close on Escape.
  useEffect(() => {
    if (!open) return;
    const outside = [document.getElementById("main"), document.getElementById("site-footer")];
    document.body.style.overflow = "hidden";
    outside.forEach((el) => el?.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      outside.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out-expo",
        hidden && !open && "-translate-y-full",
      )}
    >
      <div
        className={cn(
          "pt-[env(safe-area-inset-top)] transition-colors duration-200",
          scrolled || open ? "bg-paper" : "bg-transparent",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between gap-8 md:h-20">
          <Logo onClick={close} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-8">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "touch-target relative text-sm transition-colors xl:text-[0.9375rem]",
                        active ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {item.label}
                      {active && (
                        // Shared element: the marker glides between items on navigation.
                        <motion.span
                          layoutId="nav-marker"
                          aria-hidden
                          className="absolute inset-x-0 bottom-2 h-0.5 bg-accent"
                          transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            {/* On phones this lives in the menu. */}
            <div className="hidden sm:block">
              <ButtonLink href={site.joinHref}>Join E-Cell</ButtonLink>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-2 grid size-12 place-items-center lg:hidden"
            >
              {/* One icon slot, cross-faded with a spring so a quick double tap
                  reverses mid-way instead of snapping. */}
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ type: "spring", stiffness: 600, damping: 35 }}
                  className="grid place-items-center"
                >
                  {open ? <X className="size-6" /> : <Menu className="size-6" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            // Origin-aware: the panel grows out of the menu button (top right).
            style={{ transformOrigin: "top right" }}
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: "spring", stiffness: 520, damping: 42 }}
            className="fixed inset-x-0 bottom-0 top-[calc(4rem+env(safe-area-inset-top))] flex flex-col overflow-y-auto overscroll-contain bg-paper pb-[env(safe-area-inset-bottom)] md:top-[calc(5rem+env(safe-area-inset-top))] lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex-1 pt-4">
              <ul className="[@media(max-height:30rem)]:grid [@media(max-height:30rem)]:grid-cols-2 [@media(max-height:30rem)]:gap-x-8">
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.04 * i }}
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between py-4 font-display [@media(max-height:42rem)]:py-2 text-[2rem] font-medium leading-tight",
                          active ? "text-accent" : "text-ink",
                        )}
                      >
                        {item.label}
                        {active && <span aria-hidden className="h-0.5 w-6 bg-accent" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <div className="container-x py-8 [@media(max-height:42rem)]:py-4">
              <ButtonLink href={site.joinHref} onClick={close}>
                Join E-Cell
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
