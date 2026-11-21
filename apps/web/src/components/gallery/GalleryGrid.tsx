"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { EASE_OUT } from "@/components/motion/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import type { GalleryCategory, GalleryItem } from "@/content/types";
import { cn } from "@/lib/cn";

const aspectClass: Record<GalleryItem["aspect"], string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  tall: "aspect-[2/3]",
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
      <div role="group" aria-label="Filter photos by category" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-ink/15">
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
                "relative -mb-px border-b-2 py-4 text-[0.9375rem] transition-colors",
                selected ? "border-iris text-ink" : "border-transparent text-muted hover:text-ink",
              )}
            >
              {f} <span className="text-muted">({count})</span>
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
        variants={{ show: { transition: { staggerChildren: 0.04 } } }}
        className="mt-12 columns-2 gap-4 lg:columns-3 [&>li]:mb-4"
      >
        {visible.map((item, i) => (
          <motion.li
            key={item.id}
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.4, ease: EASE_OUT } },
            }}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group block w-full text-left"
              aria-label={`Open ${item.title} in viewer`}
            >
              <MediaFrame
                image={item.image}
                alt={item.alt}
                tone={item.tone}
                zoomOnHover
                label={`Photo: ${item.title.toLowerCase()}`}
                className={cn("rounded-sm", aspectClass[item.aspect])}
                sizes="(min-width: 1024px) 33vw, 50vw"
              />
              <span className="mt-2 flex justify-between gap-4 text-sm">
                <span className="group-hover:underline group-hover:underline-offset-4">{item.title}</span>
                <span className="text-muted">{item.category}</span>
              </span>
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {active !== null && visible[active] && (
          <Lightbox items={visible} index={active} onIndexChange={setActive} onClose={close} />
        )}
      </AnimatePresence>
    </>
  );
}

function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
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
      transition={{ duration: 0.2 }}
      className="on-dark fixed inset-0 z-[60] flex flex-col bg-ink text-paper"
    >
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <p className="text-sm text-muted-dark">
          {index + 1} of {total}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="-mr-2 flex h-12 items-center gap-2 px-2 hover:text-lavender"
          aria-label="Close viewer"
        >
          Close <X aria-hidden className="size-5" />
        </button>
      </div>

      <div className="container-x flex min-h-0 flex-1 flex-col pb-6">
        <motion.figure
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="flex min-h-0 flex-1 flex-col"
        >
          <MediaFrame
            image={item.image}
            alt={item.alt}
            tone={item.tone}
            label={`Photo: ${item.title.toLowerCase()}`}
            className="min-h-0 w-full flex-1 rounded-sm"
            sizes="100vw"
          />
          <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-display text-2xl font-medium">{item.title}</span>
            <span className="text-muted-dark">{item.category}</span>
          </figcaption>
        </motion.figure>

        {total > 1 && (
          <div className="mt-4 flex justify-between border-t border-paper/15 pt-4">
            <button type="button" onClick={prev} className="flex h-12 items-center gap-2 hover:text-lavender" aria-label="Previous photo">
              <ArrowLeft aria-hidden className="size-5" /> Previous
            </button>
            <button type="button" onClick={next} className="flex h-12 items-center gap-2 hover:text-lavender" aria-label="Next photo">
              Next <ArrowRight aria-hidden className="size-5" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
