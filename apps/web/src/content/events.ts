import type { EventItem } from "./types";

/**
 * Events, sourced from the official IIC event reports and the captions on
 * E-Cell REC's Instagram (@ecell_.rec).
 *
 * To add an event: set an ISO `date` ("2027-01-15") and it moves from Upcoming
 * to Past by itself the day after. Without a date, set `status` instead. Add `registrationUrl`, `photos`,
 * `highlights` and `results`. Put photos in
 * `apps/web/public/images/events/<event-id>/`.
 *
 * Privacy: never add participant contact details (emails, phone numbers)
 * from the reports to this file.
 */
export const events: EventItem[] = [
  {
    id: "build-and-deploy",
    title: "Build & Deploy",
    category: "Full-day workshop",
    date: "2027-01-02",
    dateLabel: "2 January 2027",
    time: "9:00 AM – 3:00 PM",
    location: "TBA (to be announced)",
    organizer: "E-Cell REC",
    audience: "1st, 2nd and 3rd years, all branches. No experience needed.",
    summary: "From idea to prototype in one day: a beginner-friendly, hands-on workshop where you build, launch and deploy your own project. Seats are limited.",
    registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfS4P34ytBYTmGpkNYHPRYGZFKVDz2lkQSOPyEbpZiY6_1sXg/viewform",
    poster: {
      src: "/images/events/posters/build-and-deploy.jpg",
      alt: "Build & Deploy poster: from idea to prototype in one day, a full-day hands-on workshop on 2 January 2027",
      width: 1080,
      height: 1350,
    },
    tone: "mid",
  },
  {
    id: "brand-your-startup",
    title: "Brand Your Startup",
    category: "Workshop",
    date: "2026-12-01",
    dateLabel: "1 December 2026",
    time: "10:00 AM – 12:30 PM",
    location: "Seminar Hall, Raghu Engineering College",
    organizer: "E-Cell REC",
    audience: "1st, 2nd and 3rd years, all branches",
    summary: "A beginner-friendly workshop on giving a startup idea a real identity: a name, a tagline and a brand.",
    highlights: {
      heading: "Highlights",
      items: [
        "Naming a startup idea",
        "Writing a tagline",
        "Shaping the brand",
        "No coding or prior experience needed",
      ],
    },
    poster: {
      src: "/images/events/posters/brand-your-startup.jpg",
      alt: "Brand Your Startup poster: a beginner-friendly workshop on 1 December 2026, 10 AM to 12:30 PM, REC Seminar Hall",
      width: 1108,
      height: 1600,
    },
    tone: "mid",
  },
  {
    id: "ideathon-5",
    title: "Ideathon 5.0",
    category: "Ideathon",
    date: "2026-11-28",
    dateLabel: "28 November 2026",
    location: "REC Seminar Hall, Saraswati Block",
    organizer: "E-Cell REC",
    summary: "An ideathon that brought together participants, mentors, judges and volunteers around new ideas and solutions.",
    highlights: {
      heading: "Themes",
      items: [
        "Sustainability and environment",
        "Agri-tech and rural innovation",
        "Fintech and digital economy",
        "Health tech and public health",
        "Smart energy infrastructure",
      ],
    },
    poster: {
      src: "/images/events/posters/ideathon-5.jpg",
      alt: "Ideathon 5.0 poster listing its five themes, on 28 November 2026 at REC Seminar Hall, Saraswati Block",
      width: 1200,
      height: 1698,
    },
    tone: "mid",
  },
  {
    id: "build-pitch-win",
    title: "Build. Pitch. Win.",
    category: "Hands-on session",
    date: "2026-09-26",
    dateLabel: "26 September 2026",
    time: "10:00 AM onwards",
    location: "Raghu Engineering College, Visakhapatnam",
    organizer: "E-Cell REC",
    audience: "Anyone with an idea or a problem to solve. No startup or prior experience needed.",
    summary: "A hands-on session on using AI for fundraising and pitch preparation, where participants build a pitch deck and pitch it.",
    highlights: {
      heading: "Highlights",
      items: [
        "Using AI tools to shape an idea",
        "Building a pitch deck and working on an MVP",
        "The basics of fundraising",
        "₹3,000 cash prize pool for the top three pitch decks",
        "50 seats, ₹50 registration per person",
      ],
    },
    poster: {
      src: "/images/events/posters/build-pitch-win.jpg",
      alt: "Build. Pitch. Win. poster: using AI to build your pitch and fundraise, 26 September, prize pool of 3,000 rupees",
      width: 1132,
      height: 1601,
    },
    tone: "mid",
  },
  {
    id: "upstox-session",
    title: "Upstox Session",
    category: "Webinar",
    date: "2026-08-28",
    dateLabel: "28 August 2026",
    time: "7:00 PM – 8:30 PM",
    location: "Online",
    organizer: "E-Cell REC and the Institution's Innovation Council, with Uplearn by Upstox",
    speaker: "Jay Mehta, Upstox Tutor",
    summary: "Introduction to Investing and Riding the Market Rollercoaster: a free, beginner-friendly webinar on understanding investing and handling market ups and downs.",
    highlights: {
      heading: "Highlights",
      items: [
        "Certificate of completion from Upstox",
        "Free Uplearn subscription for participants",
      ],
    },
    poster: {
      src: "/images/events/posters/upstox-session.jpg",
      alt: "Upstox webinar poster: Introduction to Investing and Riding the Market Rollercoaster, 28 August 2026, with Jay Mehta",
      width: 1131,
      height: 1505,
    },
    tone: "mid",
  },
  {
    id: "eureka-2026",
    title: "Eureka! Road to Enterprise 2026",
    category: "Pitching competition",
    date: "2026-08-22",
    dateLabel: "22 August 2026",
    time: "08:30 AM – 04:30 PM",
    location: "Seminar Hall, Raghu Engineering College",
    format: "Hybrid",
    organizer: "Institution's Innovation Council (IIC), Raghu Engineering College",
    audience: "Student innovators, startup teams and aspiring entrepreneurs",
    summary: "A full day of startup pitches. Student teams presented their pitch decks to faculty and an expert jury, then answered questions on their business models and solutions.",
    highlights: {
      heading: "Highlights",
      items: [
        "25 teams pitched across two in-person sessions",
        "An online round for participants who couldn't attend in person",
        "Live jury feedback after every pitch",
      ],
    },
    results: [
      { place: "First", name: "BuildNet", teamLead: "Y. Yamini" },
      { place: "Second", name: "ScamShield", teamLead: "G. Jagruthi" },
      { place: "Third", name: "FIXGO", teamLead: "B. Pavan Kumar" },
    ],
    note: "Photographs from the day will be added when available.",
    poster: {
      src: "/images/events/posters/eureka-2026.jpg",
      alt: "Poster for E-Cell IIT Bombay's Eureka! Road to Enterprise 2026, on 22 August",
      width: 1200,
      height: 1137,
    },
    tone: "light",
  },
];

/** An event is past once its day has ended in India; undated events use `status`. */
function isPast(event: EventItem, now: Date) {
  if (!event.date) return event.status === "past";
  return now.getTime() > new Date(`${event.date}T23:59:59+05:30`).getTime();
}

/**
 * Upcoming events (soonest first) and past events (as listed above). Call it
 * while rendering: the pages that use it refresh hourly (`revalidate`).
 */
export function splitEvents(now = new Date()) {
  return {
    upcomingEvents: events
      .filter((e) => !isPast(e, now))
      .sort((a, b) => (a.date ?? "9999").localeCompare(b.date ?? "9999")),
    pastEvents: events.filter((e) => isPast(e, now)),
  };
}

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
