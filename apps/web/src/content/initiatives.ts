import type { Initiative } from "./types";

/**
 * Program formats E-Cell REC runs or plans to run. Descriptions explain the
 * format; replace them with official details (frequency, dates, eligibility)
 * as programs are confirmed. Add `image` to replace the placeholder.
 */
export const initiatives: Initiative[] = [
  {
    id: "ideation-labs",
    title: "Ideation Labs",
    category: "Workshop",
    summary: "Workshops on finding a problem worth solving.",
    whatHappens:
      "You work in small groups to pick a problem you've seen on campus or at home, interview people who have it, and turn what you learn into an idea you can test.",
    forWho: "Anyone, including students who don't have an idea yet.",
    outcome: "A clearly defined problem and a first idea to test.",
    tone: "mid",
    featured: true,
  },
  {
    id: "founder-talks",
    title: "Founder Talks",
    category: "Speaker Series",
    summary: "Talks and Q&A sessions with people who have started companies.",
    whatHappens:
      "A founder or operator talks about how they started, what went wrong and what they would do differently. At least half the session is open questions from students.",
    forWho: "All students.",
    outcome: "A realistic picture of starting up, and a chance to ask directly.",
    tone: "dark",
    featured: true,
  },
  {
    id: "pitch-arena",
    title: "Pitch Arena",
    category: "Competition",
    summary: "A pitch competition with feedback from a panel.",
    whatHappens:
      "Teams present an idea in a fixed time slot, then answer questions from the panel. Every team gets written feedback, not just the winners.",
    forWho: "Teams with an idea at any stage, from sketch to prototype.",
    outcome: "Practice pitching under pressure and specific feedback on your idea.",
    tone: "light",
    featured: true,
  },
  {
    id: "startup-bootcamp",
    title: "Startup Bootcamp",
    category: "Program",
    summary: "A multi-week program that takes a team from idea to prototype.",
    whatHappens:
      "Weekly sessions on customer interviews, business models, building a prototype and pitching, with a task to finish before the next session.",
    forWho: "Teams of two to four who want to commit to an idea for several weeks.",
    outcome: "A tested idea, a working prototype and a pitch.",
    tone: "mid",
    featured: true,
  },
  {
    id: "build-sprints",
    title: "Build Sprints",
    category: "Competition",
    summary: "Hackathon-style challenges around real problems.",
    whatHappens:
      "Mixed teams of engineers, designers and business-minded students get a problem statement and a fixed time to build and demo a solution.",
    forWho: "Students from any branch. You can join solo and be matched with a team.",
    outcome: "A demo you built, and experience working on a mixed team.",
    tone: "dark",
  },
  {
    id: "mentor-circles",
    title: "Mentor Circles",
    category: "Mentorship",
    summary: "Small groups that meet a mentor regularly.",
    whatHappens:
      "A few students meet a mentor at regular intervals to talk through their project, decide next steps and report back on progress.",
    forWho: "Students working on a project or idea who want regular guidance.",
    outcome: "Accountability, and advice from someone with experience.",
    tone: "light",
  },
  {
    id: "ecosystem-connect",
    title: "Ecosystem Connect",
    category: "Ecosystem",
    summary: "Visits and meetups outside campus.",
    whatHappens:
      "Visits to incubators and startups, and attending ecosystem events, so students see how early-stage companies actually work.",
    forWho: "Students curious about working at, or starting, a startup.",
    outcome: "First-hand exposure and contacts outside the college.",
    tone: "mid",
  },
];

export const featuredInitiatives = initiatives.filter((i) => i.featured);
