"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import type { Faq } from "@/content/types";

export const faqButtonId = (prefix: string, id: string) => `${prefix}-${id}-q`;

/**
 * Accessible accordion: each question is a button inside a heading, wired to
 * its answer with `aria-expanded` / `aria-controls`. Several can be open.
 * Opening `#<button id>` in the URL (as the FAQ search does) expands that
 * question.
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

  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const match = faqs.find((f) => faqButtonId(idPrefix, f.id) === hash);
      if (match) setOpen((prev) => new Set(prev).add(match.id));
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [faqs, idPrefix]);

  return (
    <div>
      {faqs.map((faq) => {
        const isOpen = open.has(faq.id);
        const buttonId = faqButtonId(idPrefix, faq.id);
        const panelId = `${idPrefix}-${faq.id}-a`;
        return (
          <div key={faq.id} className="border-b border-line">
            <h3 className="font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(faq.id)}
                className="flex w-full scroll-mt-28 items-start justify-between gap-8 py-6 text-left text-xl font-medium transition-colors hover:text-accent"
              >
                {faq.question}
                {/* Box is one line tall so the icon centres on the first line of
                    the question, not the whole block. One icon that rotates
                    (plus → cross) so a fast re-click reverses smoothly. */}
                <span aria-hidden className="flex h-[1lh] shrink-0 items-center">
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="grid place-items-center"
                  >
                    <Plus className="size-5" />
                  </motion.span>
                </span>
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
                  transition={{ type: "spring", stiffness: 380, damping: 40 }}
                  className="overflow-hidden"
                >
                  <p className="pb-8 pr-12 text-lg text-muted">{faq.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
