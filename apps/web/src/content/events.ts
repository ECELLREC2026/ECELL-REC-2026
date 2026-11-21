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
    location: "Venue TBA · REC campus",
    summary:
      "A fast-paced session on finding problems worth solving and turning them into testable ideas.",
    tone: "iris",
    isSample: true,
  },
  {
    id: "founder-fireside",
    title: "Founder Fireside",
    category: "Speaker Series",
    status: "upcoming",
    dateLabel: "Date TBA",
    location: "Venue TBA · REC campus",
    summary:
      "An open conversation with a founder about starting up, failing forward and building teams.",
    tone: "plum",
    isSample: true,
  },
  {
    id: "pitch-night",
    title: "Pitch Night",
    category: "Competition",
    status: "upcoming",
    dateLabel: "Date TBA",
    location: "Venue TBA · REC campus",
    summary:
      "Teams pitch early-stage ideas to a panel and walk away with sharp, honest feedback.",
    tone: "lavender",
    isSample: true,
  },
  {
    id: "orientation",
    title: "E-Cell Orientation",
    category: "Community",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "An introduction to E-Cell REC, its verticals and how to get involved.",
    tone: "ink",
    isSample: true,
  },
  {
    id: "design-thinking",
    title: "Design Thinking 101",
    category: "Workshop",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "A practical workshop on empathy, problem framing and prototyping.",
    tone: "mist",
    isSample: true,
  },
  {
    id: "business-model-canvas",
    title: "Business Model Canvas",
    category: "Workshop",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "Mapping how an idea creates, delivers and captures value.",
    tone: "iris",
    isSample: true,
  },
  {
    id: "startup-quiz",
    title: "Startup Quiz",
    category: "Competition",
    status: "past",
    dateLabel: "Date TBA",
    location: "REC campus",
    summary: "A quiz on startups, brands, business history and the ecosystem.",
    tone: "plum",
    isSample: true,
  },
];

export const upcomingEvents = events.filter((e) => e.status === "upcoming");
export const pastEvents = events.filter((e) => e.status === "past");

/** Splits an event date into display parts, falling back to the label. */
export function formatEventDate(event: EventItem) {
  if (!event.date) {
    return { day: "TBA", month: "Date", full: event.dateLabel };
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
