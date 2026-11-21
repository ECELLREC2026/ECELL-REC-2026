import type { ResourceCategory } from "./types";

/**
 * Curated external resources. E-Cell REC is not affiliated with these
 * organizations. Add, remove or reorder freely.
 */
export const resourceCategories: ResourceCategory[] = [
  {
    id: "start-here",
    title: "Start here",
    description: "Foundational guides for anyone thinking about building something.",
    resources: [
      {
        id: "yc-startup-school",
        title: "Startup School",
        source: "Y Combinator",
        description: "A free online program covering ideas, validation, building and fundraising.",
        url: "https://www.startupschool.org",
        type: "Course",
      },
      {
        id: "yc-library",
        title: "YC Startup Library",
        source: "Y Combinator",
        description: "Essays, videos and talks on nearly every early-stage startup question.",
        url: "https://www.ycombinator.com/library",
        type: "Guide",
      },
      {
        id: "pg-essays",
        title: "Essays",
        source: "Paul Graham",
        description: "Classic, widely read essays on startups, ideas and ambition.",
        url: "https://paulgraham.com/articles.html",
        type: "Article",
      },
      {
        id: "stripe-atlas-guides",
        title: "Atlas Guides",
        source: "Stripe",
        description: "Practical guides on business models, pricing and running a company.",
        url: "https://stripe.com/atlas/guides",
        type: "Guide",
      },
    ],
  },
  {
    id: "books",
    title: "Books",
    description: "Reading that shapes how founders think.",
    resources: [
      {
        id: "lean-startup",
        title: "The Lean Startup",
        source: "Eric Ries",
        description: "Build–measure–learn: testing ideas quickly instead of guessing.",
        url: "https://openlibrary.org/search?q=the+lean+startup+eric+ries",
        type: "Book",
      },
      {
        id: "mom-test",
        title: "The Mom Test",
        source: "Rob Fitzpatrick",
        description: "How to talk to customers and learn the truth about your idea.",
        url: "https://openlibrary.org/search?q=the+mom+test+rob+fitzpatrick",
        type: "Book",
      },
      {
        id: "zero-to-one",
        title: "Zero to One",
        source: "Peter Thiel with Blake Masters",
        description: "On building new things rather than copying existing ones.",
        url: "https://openlibrary.org/search?q=zero+to+one+peter+thiel",
        type: "Book",
      },
      {
        id: "hard-thing",
        title: "The Hard Thing About Hard Things",
        source: "Ben Horowitz",
        description: "Candid lessons on leading through the difficult parts of building a company.",
        url: "https://openlibrary.org/search?q=the+hard+thing+about+hard+things",
        type: "Book",
      },
    ],
  },
  {
    id: "india-ecosystem",
    title: "Indian ecosystem",
    description: "Government programs and platforms supporting student and early-stage founders.",
    resources: [
      {
        id: "startup-india",
        title: "Startup India",
        source: "Government of India",
        description: "The national startup portal — schemes, recognition and learning programs.",
        url: "https://www.startupindia.gov.in",
        type: "Program",
      },
      {
        id: "aim",
        title: "Atal Innovation Mission",
        source: "NITI Aayog",
        description: "Initiatives that promote innovation and entrepreneurship across India.",
        url: "https://aim.gov.in",
        type: "Program",
      },
      {
        id: "mic",
        title: "Ministry of Education's Innovation Cell",
        source: "Ministry of Education",
        description: "Programs fostering innovation and startups in higher education institutions.",
        url: "https://mic.gov.in",
        type: "Program",
      },
      {
        id: "msh",
        title: "MeitY Startup Hub",
        source: "MeitY",
        description: "A platform connecting tech startups with programs, mentors and support.",
        url: "https://msh.meity.gov.in",
        type: "Program",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools & frameworks",
    description: "Practical tools for modelling, prototyping and pitching ideas.",
    resources: [
      {
        id: "strategyzer",
        title: "Business Model Canvas",
        source: "Strategyzer",
        description: "A one-page framework for describing how a business creates value.",
        url: "https://www.strategyzer.com",
        type: "Tool",
      },
      {
        id: "leanstack",
        title: "Lean Canvas",
        source: "LeanStack",
        description: "A startup-focused adaptation of the business model canvas.",
        url: "https://leanstack.com",
        type: "Tool",
      },
      {
        id: "figma",
        title: "Figma",
        source: "Figma",
        description: "Design and prototype product ideas collaboratively in the browser.",
        url: "https://www.figma.com",
        type: "Tool",
      },
      {
        id: "first-round-review",
        title: "First Round Review",
        source: "First Round Capital",
        description: "In-depth articles on product, hiring and company building.",
        url: "https://review.firstround.com",
        type: "Article",
      },
    ],
  },
];
