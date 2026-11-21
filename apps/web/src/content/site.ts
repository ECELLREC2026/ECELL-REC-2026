import type { SocialLink } from "./types";

/**
 * Global site configuration.
 *
 * TODO (before launch): replace every value marked PLACEHOLDER with
 * official information supplied by E-Cell REC.
 */
export const site = {
  name: "E-Cell REC",
  fullName: "Entrepreneurship Cell, Raghu Engineering College",
  institution: "Raghu Engineering College",
  description:
    "E-Cell REC is the Entrepreneurship Cell of Raghu Engineering College — a student community of builders, founders, creators and ambitious thinkers.",

  /**
   * Official logo. Drop the file into `apps/web/public/brand/` and set `src`,
   * e.g. "/brand/ecell-rec-logo.svg". While `src` is null, a typographic
   * wordmark is rendered instead.
   */
  logo: {
    src: null as string | null,
    alt: "E-Cell REC logo",
    width: 160,
    height: 40,
  },

  contact: {
    // PLACEHOLDER — replace with the official E-Cell REC email address.
    email: "ecell@example.com",
  },

  location: {
    name: "Raghu Engineering College",
    // Verify the official address with the college before launch.
    lines: ["Dakamarri, Bheemunipatnam", "Visakhapatnam, Andhra Pradesh"],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Raghu%20Engineering%20College%20Visakhapatnam",
  },

  // PLACEHOLDER — set each `url` once the official handles are confirmed.
  socials: [
    { platform: "instagram", label: "Instagram", url: null },
    { platform: "linkedin", label: "LinkedIn", url: null },
    { platform: "x", label: "X (Twitter)", url: null },
    { platform: "youtube", label: "YouTube", url: null },
  ] satisfies SocialLink[],

  /** Primary call to action used across the site. */
  joinHref: "/contact#join",
} as const;

/** Builds a mailto link with an optional pre-filled subject. */
export function mailto(subject?: string) {
  const base = `mailto:${site.contact.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
