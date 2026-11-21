import type { Member, MemberGroup } from "./types";

/**
 * Team groupings, in display order.
 */
export const memberGroups: MemberGroup[] = [
  {
    id: "faculty",
    title: "Faculty Coordinators",
    description:
      "Guiding the cell with institutional support, mentorship and perspective.",
  },
  {
    id: "leadership",
    title: "Leadership",
    description:
      "Setting direction, building partnerships and keeping the cell moving.",
  },
  {
    id: "core",
    title: "Core Team",
    description:
      "The leads who run each vertical, from events and design to outreach and tech.",
  },
];

/**
 * PLACEHOLDER profiles. The official team has not been announced yet.
 *
 * To add a real member:
 *  1. Put their photo in `apps/web/public/images/members/`. Keep the set
 *     consistent: portrait 4:5, at least 800×1000px, head and shoulders,
 *     face roughly centred, plain or uncluttered background. The site tints
 *     portraits violet (full colour on hover), so lighting needn't match.
 *  2. Replace an entry below with their name, role and
 *     `image: { src: "/images/members/name.jpg", alt: "Portrait of Name" }`.
 *  3. Optionally add `socials`, e.g.
 *     `[{ platform: "linkedin", label: "LinkedIn", url: "https://..." }]`.
 *  4. Remove `placeholder: true`.
 */
export const members: Member[] = [
  { id: "faculty-1", name: "To be announced", role: "Faculty Coordinator", group: "faculty", placeholder: true },
  { id: "faculty-2", name: "To be announced", role: "Faculty Coordinator", group: "faculty", placeholder: true },

  { id: "lead-1", name: "To be announced", role: "President", group: "leadership", placeholder: true },
  { id: "lead-2", name: "To be announced", role: "Vice President", group: "leadership", placeholder: true },
  { id: "lead-3", name: "To be announced", role: "General Secretary", group: "leadership", placeholder: true },
  { id: "lead-4", name: "To be announced", role: "Treasurer", group: "leadership", placeholder: true },

  { id: "core-1", name: "To be announced", role: "Events Lead", group: "core", placeholder: true },
  { id: "core-2", name: "To be announced", role: "Design Lead", group: "core", placeholder: true },
  { id: "core-3", name: "To be announced", role: "Marketing Lead", group: "core", placeholder: true },
  { id: "core-4", name: "To be announced", role: "Technology Lead", group: "core", placeholder: true },
  { id: "core-5", name: "To be announced", role: "Outreach Lead", group: "core", placeholder: true },
  { id: "core-6", name: "To be announced", role: "Content Lead", group: "core", placeholder: true },
  { id: "core-7", name: "To be announced", role: "Operations Lead", group: "core", placeholder: true },
  { id: "core-8", name: "To be announced", role: "Partnerships Lead", group: "core", placeholder: true },
];
