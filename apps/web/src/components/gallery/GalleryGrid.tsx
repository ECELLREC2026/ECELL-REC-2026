"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { GalleryCategory, GalleryItem } from "@/content/types";
import { cn, pad } from "@/lib/cn";

const aspectClass: Record<GalleryItem["aspect"], string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  tall: "aspect-[3/4.5]",
};

type Filter = "All" | GalleryCategory;

export function GalleryGrid({
  items,
  categories,
}: {
  items: GalleryItem[];
  categories: GalleryCategory[];
}) {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);
  const filters: Filter[] = ["All", ...categories];

  const open = (index: number, el: HTMLElement) => {
    triggerRef.current = el;
    setActive(index);
  };

  const close = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <>
      <div
        role="group"
        aria-label="Filter photos by category"
        className="flex flex-wrap gap-2"
      >
        {filters.map((f) => {
          const count = f === "All" ? items.length : items.filter((i) => i.category === f).length;
          const selected = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={selected}
              onClick={() => setFilter(f)}
              className={cn(
                "relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                selected
                  ? "border-ink text-paper"
                  : "border-ink/15 text-ink hover:border-ink/60",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="gallery-filter"
                  className="absolute inset-0 -z-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <span className="relative">{f}</span>
              <span className={cn("relative font-mono text-[0.6875rem]", selected ? "text-lavender" : "text-muted")}>
                {pad(count)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photos{filter === "All" ? "" : ` in ${filter}`}.
      </p>

      <motion.ul
        key={filter}
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}
        className="mt-12 columns-2 gap-3 sm:gap-4 lg:columns-3 [&>li]:mb-3 sm:[&>li]:mb-4"
      >
        {visible.map((item, i) => (
          <motion.li
            key={item.id}
            variants={{
              hidden: { opacity: 0, y: 30 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
            }}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group relative block w-full overflow-hidden rounded-sm text-left"
              aria-label={`Open ${item.title} in viewer`}
            >
              <MediaFrame
                image={item.image}
                alt={item.alt}
                tone={item.tone}
                seed={items.indexOf(item)}
                zoomOnHover
                label={item.category}
                className={aspectClass[item.aspect]}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35" />
              <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-paper opacity-0 transition-all duration-500 ease-out-expo group-hover:opacity-100 group-focus-visible:opacity-100 translate-y-3 group-hover:translate-y-0">
                <span>
                  <span className="eyebrow block text-lavender">{item.category}</span>
                  <span className="mt-1 block font-display text-xl font-medium">{item.title}</span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink">
                  <Plus aria-hidden className="size-5" />
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {active !== null && visible[active] && (
          <Lightbox
            items={visible}
            index={active}
            seedOf={(it) => items.indexOf(it)}
            onIndexChange={setActive}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function Lightbox({
  items,
  index,
  seedOf,
  onIndexChange,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  seedOf: (item: GalleryItem) => number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const total = items.length;

  const prev = useCallback(() => onIndexChange((index - 1 + total) % total), [index, total, onIndexChange]);
  const next = useCallback(() => onIndexChange((index + 1) % total), [index, total, onIndexChange]);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab" && dialogRef.current) {
        // Keep focus inside the dialog.
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  if (!item) return null;

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — photo ${index + 1} of ${total}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="dark-surface fixed inset-0 z-[60] flex flex-col bg-ink/95 text-paper backdrop-blur-md"
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <p className="font-mono text-sm text-muted-dark">
          {pad(index + 1)} <span className="opacity-50">/ {pad(total)}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="grid size-11 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-ink"
          aria-label="Close viewer"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Clicking the backdrop closes the viewer */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-24" onClick={onClose}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={item.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
            className="flex h-full max-h-[78svh] w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <MediaFrame
              image={item.image}
              alt={item.alt}
              tone={item.tone}
              seed={seedOf(item)}
              label={item.category}
              className="min-h-0 w-full flex-1 rounded-sm"
              sizes="100vw"
            />
            <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-2xl font-medium tracking-tight">{item.title}</span>
              <span className="eyebrow text-lavender">{item.category}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-paper/25 bg-ink/60 transition-colors hover:bg-paper hover:text-ink md:left-6 md:size-14"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-paper/25 bg-ink/60 transition-colors hover:bg-paper hover:text-ink md:right-6 md:size-14"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}
