import type { Initiative } from "./types";

/**
 * Program formats E-Cell REC runs or plans to run. Descriptions are
 * representative — update them with official details as programs are confirmed.
 * Add `image: { src: "/images/initiatives/...", alt: "..." }` to replace
 * the placeholder artwork.
 */
export const initiatives: Initiative[] = [
  {
    id: "ideation-labs",
    title: "Ideation Labs",
    category: "Workshop",
    summary: "Hands-on sessions for finding problems worth solving.",
    description:
      "Small-group workshops where students learn to spot real problems, frame them sharply and generate ideas worth testing. Expect sticky notes, fast feedback and frameworks you can reuse.",
    highlights: ["Problem discovery", "Design thinking", "Rapid ideation"],
    tone: "iris",
    featured: true,
  },
  {
    id: "founder-talks",
    title: "Founder Talks",
    category: "Speaker Series",
    summary: "Honest conversations with people who've built things.",
    description:
      "Fireside chats and talks with founders, operators and ecosystem builders — focused on what actually happened, not the highlight reel. Every session ends with open Q&A.",
    highlights: ["Fireside chats", "Open Q&A", "Real stories"],
    tone: "ink",
    featured: true,
  },
  {
    id: "pitch-arena",
    title: "Pitch Arena",
    category: "Competition",
    summary: "Pitch your idea, get grilled, get better.",
    description:
      "A pitch competition where teams present to a panel and receive direct, constructive feedback. Built to sharpen storytelling, thinking under pressure and the business behind the idea.",
    highlights: ["Live pitching", "Panel feedback", "Storytelling"],
    tone: "lavender",
    featured: true,
  },
  {
    id: "startup-bootcamp",
    title: "Startup Bootcamp",
    category: "Program",
    summary: "A structured path from idea to first prototype.",
    description:
      "A multi-week program that takes teams through validation, business models, prototyping and pitching — with weekly milestones that keep momentum high.",
    highlights: ["Customer validation", "Business models", "MVP sprints"],
    tone: "plum",
    featured: true,
  },
  {
    id: "build-sprints",
    title: "Build Sprints",
    category: "Competition",
    summary: "Time-boxed challenges around real problems.",
    description:
      "Hackathon-style sprints where cross-disciplinary teams build solutions to real campus and community problems in a single, focused stretch.",
    highlights: ["Cross-disciplinary teams", "Prototyping", "Demo day"],
    tone: "mist",
  },
  {
    id: "mentor-circles",
    title: "Mentor Circles",
    category: "Mentorship",
    summary: "Small groups, experienced guides, regular check-ins.",
    description:
      "Peer groups paired with mentors for regular check-ins on ideas, projects and careers — a space to get unstuck and stay accountable.",
    highlights: ["Peer learning", "Accountability", "Guidance"],
    tone: "iris",
  },
  {
    id: "ecosystem-connect",
    title: "Ecosystem Connect",
    category: "Ecosystem",
    summary: "Getting students closer to the startup world.",
    description:
      "Visits, meetups and collaborations that connect students with incubators, startups and the wider entrepreneurial ecosystem beyond campus.",
    highlights: ["Startup visits", "Meetups", "Collaborations"],
    tone: "ink",
  },
];

export const featuredInitiatives = initiatives.filter((i) => i.featured);
