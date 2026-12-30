import type { SocialLink } from "./types";

/**
 * The site's public address, used for link previews and the sitemap. Set
 * NEXT_PUBLIC_SITE_URL (e.g. "https://example.org") on the host; on Vercel
 * the production domain is used if it isn't set.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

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
    src: "/brand/ecell-rec-logo.png" as string | null,
    alt: "E-Cell, Raghu Engineering College",
    width: 386,
    height: 135,
  },

  /** Institutional logos, shown on the About page. */
  institutionLogos: [
    { src: "/brand/raghu-engineering-college-logo.png", alt: "Raghu Engineering College (Autonomous), Visakhapatnam, established 2001", width: 256, height: 86 },
    { src: "/brand/iic-logo.png", alt: "Institution's Innovation Council, a Ministry of HRD initiative", width: 256, height: 101 },
  ],

  contact: {
    email: "e-cell@raghuenggcollege.in",
  },

  location: {
    name: "Raghu Engineering College",
    // Verify the official address with the college before launch.
    lines: ["Dakamarri, Bheemunipatnam", "Visakhapatnam, Andhra Pradesh"],
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Raghu%20Engineering%20College%20Visakhapatnam",
  },

  socials: [
    { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/ecell_.rec/" },
    { platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/e-cell-rec-56b265327/" },
    { platform: "whatsapp", label: "WhatsApp community", url: "https://chat.whatsapp.com/LFqlwMIgQhj6Fw6NrJS8lj" },
  ] satisfies SocialLink[],

  /** Primary call to action used across the site: the membership form. */
  joinHref:
    "https://docs.google.com/forms/d/e/1FAIpQLScREEcbO9Pa79KS1HM_pZrzGdckktvsbKiGKPTII-K_1ztS0w/viewform?usp=dialog",
} as const;

/** Builds a mailto link with an optional pre-filled subject. */
export function mailto(subject?: string) {
  const base = `mailto:${site.contact.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
