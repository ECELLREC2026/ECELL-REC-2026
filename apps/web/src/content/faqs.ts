import type { FaqCategory } from "./types";

/**
 * Frequently asked questions. Answers avoid specific dates or claims —
 * update them as official processes are confirmed.
 */
export const faqCategories: FaqCategory[] = [
  {
    id: "about",
    title: "About E-Cell",
    faqs: [
      {
        id: "what-is-ecell",
        question: "What is E-Cell REC?",
        answer:
          "E-Cell REC is the Entrepreneurship Cell of Raghu Engineering College — a student-run community that helps students explore entrepreneurship through workshops, talks, competitions and hands-on projects.",
      },
      {
        id: "startup-only",
        question: "Is E-Cell only for people who already have a startup?",
        answer:
          "Not at all. Most members start with curiosity, not a company. E-Cell is for anyone who wants to think like a builder — whether you end up founding a startup, joining one, or bringing that mindset to any career.",
      },
      {
        id: "branches",
        question: "Do I need to be from a particular branch?",
        answer:
          "No. Good ventures need engineers, designers, writers, marketers and organisers. Students from every branch and year are welcome to take part.",
      },
    ],
  },
  {
    id: "membership",
    title: "Membership",
    faqs: [
      {
        id: "how-to-join",
        question: "How do I join E-Cell REC?",
        answer:
          "Recruitment drives are announced on our official channels. You can also reach out through the Contact page to express interest, and we'll let you know when applications open.",
      },
      {
        id: "time-commitment",
        question: "How much time does being a member take?",
        answer:
          "It depends on your role. Attending events is flexible; core team roles involve more regular commitment, especially around events. We work around academic schedules.",
      },
      {
        id: "experience",
        question: "Do I need prior experience?",
        answer:
          "No experience is required. Willingness to learn, take initiative and work with others matters far more than a résumé.",
      },
    ],
  },
  {
    id: "events",
    title: "Events & participation",
    faqs: [
      {
        id: "who-can-attend",
        question: "Can non-members attend events?",
        answer:
          "Many E-Cell events are open to all students. Each event listing will mention eligibility and registration details when it's announced.",
      },
      {
        id: "event-updates",
        question: "Where are events announced?",
        answer:
          "Events are listed on the Events page of this website and shared through our official social channels.",
      },
      {
        id: "propose-event",
        question: "Can I suggest an event, speaker or workshop?",
        answer:
          "Yes, please do. Send us your idea through the Contact page — good suggestions from students often become our best events.",
      },
    ],
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    faqs: [
      {
        id: "have-idea",
        question: "I have an idea. What should I do first?",
        answer:
          "Talk to the people who have the problem you want to solve — before building anything. Our Resources page has guides on customer conversations and validation, and E-Cell sessions are a good place to test your thinking.",
      },
      {
        id: "no-idea",
        question: "I want to build something but don't have an idea yet. Is that okay?",
        answer:
          "Completely. Many founders start by joining a team or exploring problems they care about. Ideation workshops and build sprints are designed exactly for this.",
      },
      {
        id: "find-cofounder",
        question: "Can E-Cell help me find teammates?",
        answer:
          "E-Cell events bring together students with different skills and interests, which makes them a natural place to meet potential teammates and collaborators.",
      },
    ],
  },
];
