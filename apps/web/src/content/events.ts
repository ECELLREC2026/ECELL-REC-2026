import type { EventItem } from "./types";

/**
 * Events, sourced from the official IIC event reports.
 *
 * To add an event: set `status` ("upcoming" or "past"), an ISO `date`
 * ("2027-01-15") once confirmed, and optionally `registrationUrl`, `photos`,
 * `highlights` and `results`. Put photos in
 * `apps/web/public/images/events/<event-id>/`.
 *
 * Privacy: never add participant contact details (emails, phone numbers)
 * from the reports to this file.
 */
export const events: EventItem[] = [
  {
    id: "funding-essentials",
    title: "Funding Essentials for Student Startups",
    category: "Session",
    status: "past",
    date: "2026-08-29",
    dateLabel: "29 August 2026",
    location: "Raghu Engineering College",
    organizer: "Institution's Innovation Council (IIC), Raghu Engineering College",
    speaker: "Yashwant Parchuri",
    audience: "Student entrepreneurs and early-stage founders",
    summary:
      "A session on venture capital and angel investment: the terms founders meet when raising money, where early-stage funding comes from, and what to prepare before approaching an investor.",
    overview:
      "The session moved from concepts to practice. Participants were introduced to key investment terms, the types of investors and funding available at each stage, and what a founder must address before seeking funding. It closed with real-world examples of problems early-stage startups commonly run into.",
    highlights: {
      heading: "What was covered",
      items: [
        "Investment terms every founder should know: valuation, dilution, cap tables, term sheets, liquidation preference, vesting and SAFEs.",
        "Sources of early-stage funding — from friends and family to angels, venture funds, incubators and government schemes — and the stage each suits.",
        "A worked example of how founder ownership shrinks across an angel round and a seed round.",
        "Clauses to read carefully in a term sheet before signing.",
        "A pre-funding checklist: legal structure, IP ownership, financial model, pitch deck and data room.",
        "Common mistakes, such as giving away too much equity early or skipping founder vesting.",
      ],
    },
    photos: [
      { src: "/images/events/funding-essentials/group-photo-1.jpg", alt: "Attendees of the Funding Essentials session standing together for a group photo in a classroom" },
      { src: "/images/events/funding-essentials/discussion-1.jpg", alt: "Students seated along a table listen as a participant speaks during the discussion" },
      { src: "/images/events/funding-essentials/group-photo-2.jpg", alt: "Group photo of the session's attendees in front of the classroom boards" },
      { src: "/images/events/funding-essentials/discussion-2.jpg", alt: "A participant speaks while others listen at the discussion table" },
      { src: "/images/events/funding-essentials/group-photo-3.jpg", alt: "Another group photo of the attendees after the session" },
    ],
    tone: "mid",
  },
  {
    id: "eureka-2026",
    title: "Eureka! Road to Enterprise 2026",
    category: "Pitching Competition",
    status: "past",
    dateLabel: "2026",
    time: "08:30 AM – 04:30 PM",
    location: "Seminar Hall, Raghu Engineering College",
    format: "Hybrid — in person, plus an online round",
    organizer: "Institution's Innovation Council (IIC), Raghu Engineering College",
    audience: "Student innovators, startup teams and aspiring entrepreneurs",
    participation: "25 teams",
    summary:
      "A full-day pitching competition where student teams presented their startup ideas to faculty and an expert jury, then answered questions on their business models.",
    overview:
      "Teams presented pitch decks across two in-person sessions in the Seminar Hall, each followed by questions from the jury on business models and proposed solutions. A third, online session let teams who couldn't attend in person pitch and receive live feedback. The day opened with a briefing on how pitches would be evaluated.",
    highlights: {
      heading: "How the day ran",
      items: [
        "Briefing on the pitching process and evaluation criteria.",
        "Session 1: teams presented in sequence, each followed by jury questions.",
        "Lunch and networking with faculty and judges.",
        "Session 2: the remaining teams pitched and were evaluated.",
        "Session 3: an online round for teams unable to attend in person.",
        "Felicitation of judges, vote of thanks and group photographs.",
      ],
    },
    results: [
      { place: "First", name: "BuildNet", teamLead: "Y. Yamini" },
      { place: "Second", name: "ScamShield", teamLead: "G. Jagruthi" },
      { place: "Third", name: "FIXGO", teamLead: "B. Pavan Kumar" },
    ],
    note: "The exact date of the competition hasn't been published yet. Photographs from the day will be added when available.",
    tone: "light",
  },
];

export const upcomingEvents = events.filter((e) => e.status === "upcoming");
export const pastEvents = events.filter((e) => e.status === "past");

/** Splits an event date into display parts, falling back to the label. */
export function formatEventDate(event: EventItem) {
  if (!event.date) {
    return { day: "", month: "", full: event.dateLabel };
  }
  const d = new Date(`${event.date}T00:00:00`);
  return {
    day: d.toLocaleDateString("en-IN", { day: "2-digit" }),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
    full: d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
  };
}
