"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { EASE_OUT } from "@/components/motion/Reveal";
import type { Faq } from "@/content/types";

/**
 * Accessible accordion: each question is a button inside a heading, wired to
 * its answer with `aria-expanded` / `aria-controls`. Several can be open.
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
        const Icon = isOpen ? Minus : Plus;
        return (
          <div key={faq.id} className="border-b border-ink/15">
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(faq.id)}
                className="flex w-full items-start justify-between gap-8 py-6 text-left text-xl font-medium transition-colors hover:text-iris"
              >
                {faq.question}
                <Icon aria-hidden className="mt-1 size-5 shrink-0" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-8 pr-12 text-lg text-muted">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
