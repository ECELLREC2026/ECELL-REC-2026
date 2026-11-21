"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useOptimistic, useState, useTransition } from "react";

type Status = "idle" | "copied" | "failed";

/**
 * Copies text with an optimistic update: the button says "Copied" the moment
 * it's pressed, while the clipboard write runs. If the write fails, React
 * drops the optimistic state and the button explains instead.
 */
export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [shown, setOptimistic] = useOptimistic<Status, Status>(status, (_, next) => next);
  const [, startTransition] = useTransition();

  const copy = () =>
    startTransition(async () => {
      setOptimistic("copied");
      try {
        await navigator.clipboard.writeText(text);
        setStatus("copied");
        setTimeout(() => setStatus("idle"), 2000);
      } catch {
        setStatus("failed");
      }
    });

  const message = shown === "copied" ? "Copied" : shown === "failed" ? "Copy blocked: select the address" : label;

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-11 min-w-11 items-center gap-2 rounded-sm bg-sand pl-4 pr-3 text-sm font-medium transition-[background-color,transform] duration-200 hover:bg-stone active:translate-y-px"
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={shown}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ type: "spring", stiffness: 600, damping: 40 }}
          className="inline-flex items-center gap-2"
        >
          {message}
          {shown === "copied" ? (
            <Check aria-hidden className="size-4 text-accent" />
          ) : (
            <Copy aria-hidden className="size-4" />
          )}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {shown === "copied" ? "Email address copied" : shown === "failed" ? "Couldn't copy the email address" : ""}
      </span>
    </button>
  );
}
