import type { EventItem } from "./types";

/**
 * Events, sourced from the official IIC event reports and the captions on
 * E-Cell REC's Instagram (@ecell_.rec).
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
    id: "build-and-deploy",
    title: "Build & Deploy",
    category: "Hands-on event",
    status: "upcoming",
    date: "2027-01-02",
    dateLabel: "2 January 2027",
    time: "9:00 AM – 3:00 PM",
    location: "Venue to be announced",
    organizer: "E-Cell REC",
    audience: "1st, 2nd and 3rd years, all branches. No experience needed.",
    summary: "A beginner-friendly, hands-on event where you build, launch and deploy your own project. Seats are limited.",
    registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfS4P34ytBYTmGpkNYHPRYGZFKVDz2lkQSOPyEbpZiY6_1sXg/viewform",
    tone: "mid",
  },
  {
    id: "eureka-2026",
    title: "Eureka! Road to Enterprise 2026",
    category: "Pitching competition",
    status: "past",
    dateLabel: "2026 · date to be confirmed",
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
    tone: "light",
  },
  {
    id: "brand-your-startup",
    title: "Brand Your Startup",
    category: "Workshop",
    status: "past",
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
    tone: "mid",
  },
  {
    id: "ideathon-5",
    title: "Ideathon 5.0",
    category: "Ideathon",
    status: "past",
    date: "2026-11-28",
    dateLabel: "28 November 2026",
    organizer: "E-Cell REC",
    summary: "An ideathon that brought together participants, mentors, judges and volunteers around new ideas and solutions.",
    tone: "mid",
  },
  {
    id: "build-pitch-win",
    title: "Build. Pitch. Win.",
    category: "Hands-on session",
    status: "past",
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
    tone: "mid",
  },
  {
    id: "funding-essentials",
    title: "Funding Essentials for Student Startups",
    category: "Expert session",
    status: "past",
    date: "2026-08-29",
    dateLabel: "29 August 2026",
    location: "Raghu Engineering College",
    organizer: "Institution's Innovation Council (IIC), Raghu Engineering College",
    speaker: "Yashwant Parchuri",
    audience: "Student entrepreneurs and early-stage founders",
    summary: "An introduction to how early-stage student ventures raise money: bootstrapping, grants, competitions and angel funding.",
    highlights: {
      heading: "Highlights",
      items: [
        "Funding stages and terms",
        "Government schemes for students",
        "Open Q&A",
      ],
    },
    photos: [
      { src: "/images/events/funding-essentials/group-photo-1.jpg", alt: "Attendees of the Funding Essentials session standing together for a group photo in a classroom" },
      { src: "/images/events/funding-essentials/discussion-1.jpg", alt: "Students seated along a table listen as a participant speaks during the discussion" },
      { src: "/images/events/funding-essentials/group-photo-2.jpg", alt: "Group photo of the session's attendees in front of the classroom boards" },
      { src: "/images/events/funding-essentials/discussion-2.jpg", alt: "A participant speaks while others listen at the discussion table" },
      { src: "/images/events/funding-essentials/group-photo-3.jpg", alt: "Another group photo of the attendees after the session" },
    ],
    note: "Date to be confirmed.",
    tone: "mid",
  },
  {
    id: "freshie-intro-2026",
    title: "Freshie Intro '26",
    category: "Welcome event",
    status: "past",
    dateLabel: "2026 · date to be confirmed",
    location: "Raghu Engineering College",
    organizer: "E-Cell REC, with NEC 2026",
    audience: "First-year students",
    summary: "A welcome event for first-year students to meet the people and experiences of campus.",
    tone: "mid",
  },
  {
    id: "social-media-challenge-2026",
    title: "Social Media Challenge",
    category: "Online competition",
    status: "past",
    dateLabel: "2026 · date to be confirmed",
    format: "Online",
    location: "Online",
    organizer: "E-Cell REC, in association with E-Cell IIT Bombay's National Entrepreneurship Challenge 2026",
    summary: "An online challenge built on scenario-based questions about real entrepreneurial situations. The most creative and strategic response wins.",
    tone: "mid",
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
