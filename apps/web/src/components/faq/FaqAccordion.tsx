"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import type { Faq } from "@/content/types";
import { cn } from "@/lib/cn";

/**
 * Accessible accordion: each question is a button in a heading, wired to its
 * answer panel with `aria-expanded` / `aria-controls`. Several can be open.
 */
export function FaqAccordion({ faqs, idPrefix }: { faqs: Faq[]; idPrefix: string }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set());

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="border-t border-ink/15">
      {faqs.map((faq) => {
        const isOpen = open.has(faq.id);
        const buttonId = `${idPrefix}-${faq.id}-q`;
        const panelId = `${idPrefix}-${faq.id}-a`;
        return (
          <div key={faq.id} className="border-b border-ink/15">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(faq.id)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              >
                <span
                  className={cn(
                    "font-display text-xl font-medium tracking-[-0.02em] transition-colors md:text-2xl",
                    isOpen ? "text-iris" : "group-hover:text-iris",
                  )}
                >
                  {faq.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-out-expo",
                    isOpen
                      ? "rotate-45 border-iris bg-iris text-white"
                      : "border-ink/20 group-hover:border-ink",
                  )}
                >
                  <Plus className="size-5" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pr-14 text-lg leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
