import type { EventItem } from "./types";

/**
 * SAMPLE events. These show how the page works and are labelled as samples
 * in the UI. Replace them with real events:
 *  - set `date` to an ISO date ("2027-01-15") once confirmed,
 *  - set `status` to "upcoming" or "past",
 *  - add `registrationUrl` for sign-ups,
 *  - remove `isSample`.
 */
export const events: EventItem[] = [
  {
    id: "ideation-sprint",
    title: "Ideation Sprint",
    category: "Workshop",
    status: "upcoming",
    dateLabel: "Date TBA",
    location: "Venue TBA, REC campus",
    summary:
      "Pick a problem you care about, interview two classmates about it and leave with an idea you can test.",
    audience: "Open to all REC students",
    tone: "mid",
    isSample: true,
  },
  {
    id: "founder-fireside",
    title: "Founder Fireside",
    category: "Speaker Series",
    status: "upcoming",
    dateLabel: "Date TBA",
    location: "Venue TBA, REC campus",
    summary:
      "A founder talks about starting a company, followed by open questions from students.",
    audience: "Open to all REC students",
    tone: "dark",
    isSample: true,
  },
  {
    id: "pitch-night",
    title: "Pitch Night",
    category: "Competition",
    status: "upcoming",
    dateLabel: "Date TBA",
    location: "Venue TBA, REC campus",
    summary:
      "Teams pitch an early-stage idea to a panel. Every team receives written feedback.",
    audience: "Teams of two to four",
    tone: "light",
    isSample: true,
  },
  {
    id: "orientation",
    title: "E-Cell Orientation",
    category: "Community",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "An introduction to E-Cell REC, its teams and how to get involved.",
    audience: "Open to all REC students",
    tone: "dark",
    isSample: true,
  },
  {
    id: "design-thinking",
    title: "Design Thinking 101",
    category: "Workshop",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "Interviewing users, framing a problem and sketching a first prototype.",
    audience: "Open to all REC students",
    tone: "light",
    isSample: true,
  },
  {
    id: "business-model-canvas",
    title: "Business Model Canvas",
    category: "Workshop",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "Mapping who an idea serves, what it costs and how it could earn money.",
    audience: "Open to all REC students",
    tone: "mid",
    isSample: true,
  },
  {
    id: "startup-quiz",
    title: "Startup Quiz",
    category: "Competition",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "A team quiz on startups, brands and business history.",
    audience: "Teams of two",
    tone: "dark",
    isSample: true,
  },
];

export const upcomingEvents = events.filter((e) => e.status === "upcoming");
export const pastEvents = events.filter((e) => e.status === "past");

/** Splits an event date into display parts, falling back to the label. */
export function formatEventDate(event: EventItem) {
  if (!event.date) {
    return { day: "TBA", month: "", full: event.dateLabel };
  }
  const d = new Date(`${event.date}T00:00:00`);
  return {
    day: d.toLocaleDateString("en-IN", { day: "2-digit" }),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
    full: d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}
