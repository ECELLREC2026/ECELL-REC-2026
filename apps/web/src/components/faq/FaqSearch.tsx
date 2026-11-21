"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { faqButtonId } from "./FaqAccordion";

type Entry = { id: string; question: string; answer: string; categoryId: string; category: string };

/**
 * FAQ search as an ARIA 1.2 combobox: type to filter, ↑/↓ to move, Enter to
 * jump to the question (which opens it), Escape to clear. Answers stay
 * collapsed until asked for.
 */
export function FaqSearch({ entries }: { entries: Entry[] }) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    return entries
      .filter((e) => {
        const text = `${e.question} ${e.answer}`.toLowerCase();
        return terms.every((t) => text.includes(t));
      })
      .slice(0, 6);
  }, [entries, query]);

  const expanded = focused && query.trim().length > 0;
  const optionId = (i: number) => `${listId}-opt-${i}`;

  const choose = (entry: Entry) => {
    const id = faqButtonId(entry.categoryId, entry.id);
    window.location.hash = id;
    setQuery("");
    // Move focus to the opened question once it has rendered.
    requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      choose(results[active]);
    } else if (e.key === "Escape") {
      setQuery("");
    }
  };

  return (
    <div className="relative max-w-xl">
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search the FAQs
      </label>
      <div className="flex h-12 items-center gap-3 rounded-sm bg-sand px-4 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-accent">
        <Search aria-hidden className="size-5 shrink-0 text-muted" />
        <input
          ref={inputRef}
          id={`${listId}-input`}
          type="search"
          role="combobox"
          aria-expanded={expanded}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={expanded && results[active] ? optionId(active) : undefined}
          autoComplete="off"
          placeholder="Search questions"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={onKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted"
        />
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-label="Matching questions"
            style={{ transformOrigin: "top left" }}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 600, damping: 40 }}
            className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-sm bg-stone py-2"
          >
            {results.length === 0 ? (
              <li className="px-4 py-3 text-muted">No matching questions</li>
            ) : (
              results.map((r, i) => (
                <li
                  key={`${r.categoryId}-${r.id}`}
                  id={optionId(i)}
                  role="option"
                  aria-selected={i === active}
                  // mousedown, not click: fires before the input's blur closes the list.
                  onMouseDown={(e) => {
                    e.preventDefault();
                    choose(r);
                  }}
                  onMouseMove={() => setActive(i)}
                  className={`flex min-h-11 cursor-pointer flex-col justify-center px-4 py-2 ${i === active ? "bg-paper" : ""}`}
                >
                  <span>{r.question}</span>
                  <span className="text-sm text-muted">{r.category}</span>
                </li>
              ))
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
