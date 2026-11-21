import type { NavItem } from "./types";

/** Primary navigation (Home is reached via the logo). */
export const mainNav: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/members", label: "Members" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/resources", label: "Resources" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

/**
 * The tone of each page's hero, so the header can match it before the
 * visitor scrolls. Keep this in sync with the `tone` passed to `PageHero`.
 */
export const heroTone: Record<string, "dark" | "light"> = {
  "/": "dark",
  "/about": "light",
  "/members": "dark",
  "/initiatives": "light",
  "/events": "dark",
  "/gallery": "light",
  "/resources": "dark",
  "/faqs": "light",
  "/contact": "dark",
};
