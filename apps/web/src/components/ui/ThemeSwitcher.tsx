"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Palette, X } from "lucide-react";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { STORAGE_KEY, isTheme, themes, type ThemeId } from "./themes";

/**
 * Temporary palette picker for comparing colour themes (see app/themes.css).
 * Sets <html data-theme>, remembers the choice, and accepts ?theme=<id> so a
 * link opens in a given palette. "[" and "]" step through the themes.
 * Delete this component and themes.css once a palette is chosen.
 */

function apply(id: ThemeId) {
  if (id === "ultraviolet") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = id;
  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {}
}

// The <html data-theme> attribute is the source of truth (the boot script sets it before paint).
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
function readTheme(): ThemeId {
  const t = document.documentElement.dataset.theme ?? null;
  return isTheme(t) ? t : "ultraviolet";
}

const spring = { type: "spring", stiffness: 520, damping: 34 } as const;

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const current = useSyncExternalStore(subscribe, readTheme, () => "ultraviolet" as ThemeId);
  const choose = useCallback((id: ThemeId) => apply(id), []);

  // "[" / "]" step through themes; Escape closes the panel.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable]")) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "[" && e.key !== "]") return;
      const i = themes.findIndex((t) => t.id === current);
      const next = themes[(i + (e.key === "]" ? 1 : themes.length - 1)) % themes.length];
      choose(next.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, choose]);

  const active = themes.find((t) => t.id === current)!;

  return (
    <div className="fixed bottom-4 left-4 z-[90] flex flex-col items-start gap-2 pb-[env(safe-area-inset-bottom)] text-sm">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Colour themes"
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={spring}
            style={{ transformOrigin: "bottom left" }}
            className="w-[min(20rem,calc(100vw-2rem))] rounded-sm bg-onyx p-2 text-[oklch(0.97_0_0)] shadow-2xl"
          >
            <ul className="flex flex-col">
              {themes.map((t) => {
                const selected = t.id === current;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => choose(t.id)}
                      aria-pressed={selected}
                      className="relative flex min-h-11 w-full items-center gap-3 rounded-xs px-2 py-2 text-left"
                    >
                      {selected && (
                        <motion.span layoutId="theme-marker" transition={spring} className="absolute inset-0 rounded-xs bg-[oklch(1_0_0/0.12)]" />
                      )}
                      <span aria-hidden className="relative flex h-8 w-16 shrink-0 overflow-hidden rounded-xs">
                        {t.swatch.map((c, i) => (
                          <span key={i} className="flex-1" style={{ backgroundColor: c }} />
                        ))}
                      </span>
                      <span className="relative flex flex-col leading-tight">
                        <span className="font-semibold">{t.label}</span>
                        <span className="text-[oklch(0.8_0_0)]">{t.note}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="px-2 pb-1 pt-2 text-[oklch(0.8_0_0)]">Press [ and ] to step through</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close colour themes" : `Colour theme: ${active.label}`}
        whileTap={{ scale: 0.94 }}
        transition={spring}
        className="flex min-h-11 items-center gap-2 rounded-sm bg-onyx px-3 text-[oklch(0.97_0_0)] shadow-lg"
      >
        {open ? <X size={18} aria-hidden /> : <Palette size={18} aria-hidden />}
        <span className="font-semibold">{active.label}</span>
      </motion.button>
    </div>
  );
}
