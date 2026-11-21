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
          "border-b transition-colors duration-200",
          scrolled || open ? "border-ink/10 bg-paper" : "border-transparent bg-transparent",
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
                        "relative block py-2 text-sm transition-colors xl:text-[0.9375rem]",
                        active ? "text-ink" : "text-ink/60 hover:text-ink",
                      )}
                    >
                      {item.label}
                      {active && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-iris" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <ButtonLink href={site.joinHref} className="hidden h-10 px-4 sm:inline-flex">
              Join E-Cell
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-2 grid size-12 place-items-center lg:hidden"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-paper md:top-20 lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex-1 pt-4">
              <ul>
                {mainNav.map((item, i) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.04 * i }}
                      className="border-b border-ink/10"
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between py-4 font-display text-[2rem] font-medium leading-tight tracking-[-0.03em]",
                          active ? "text-iris" : "text-ink",
                        )}
                      >
                        {item.label}
                        {active && <span className="font-sans text-sm font-normal tracking-normal">Current page</span>}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
            <div className="container-x py-8">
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
