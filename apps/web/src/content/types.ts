/**
 * Shared content types. Every page reads from typed data files in
 * `src/content`, so updating the site never requires touching components.
 */

/** Neutral shade used for image placeholders until photos are added. */
export type Tone = "light" | "mid" | "dark";

/**
 * A real image. Place files in `apps/web/public/images/...` and reference
 * them as `/images/...`. When `image` is omitted, a designed placeholder is shown.
 */
export type ImageAsset = {
  src: string;
  alt: string;
};

export type SocialPlatform =
  | "instagram"
  | "linkedin"
  | "x"
  | "youtube"
  | "github"
  | "website";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  /** `null` until the official URL is confirmed — rendered as "coming soon". */
  url: string | null;
};

export type NavItem = {
  href: string;
  label: string;
};

export type MemberGroupId = "faculty" | "leadership" | "core";

export type MemberGroup = {
  id: MemberGroupId;
  title: string;
  description?: string;
};

export type Member = {
  id: string;
  name: string;
  role: string;
  group: MemberGroupId;
  /** One line on what they do. */
  bio?: string;
  image?: ImageAsset;
  socials?: SocialLink[];
  /** Marks placeholder entries so they are easy to find and replace. */
  placeholder?: boolean;
};

export type InitiativeCategory =
  | "Workshop"
  | "Speaker Series"
  | "Competition"
  | "Program"
  | "Mentorship"
  | "Ecosystem";

export type Initiative = {
  id: string;
  title: string;
  category: InitiativeCategory;
  /** One sentence: what this is. */
  summary: string;
  /** What actually happens in a session. */
  whatHappens: string;
  /** Who should come. */
  forWho: string;
  /** What a participant leaves with. */
  outcome: string;
  tone: Tone;
  image?: ImageAsset;
  featured?: boolean;
};

export type EventStatus = "upcoming" | "past";

export type EventItem = {
  id: string;
  title: string;
  category: string;
  status: EventStatus;
  /** ISO date (YYYY-MM-DD). Leave `undefined` until the date is confirmed. */
  date?: string;
  /** Shown when `date` is missing, e.g. "Date TBA". */
  dateLabel: string;
  location?: string;
  summary: string;
  /** Who the event is for, e.g. "Open to all REC students". */
  audience?: string;
  tone: Tone;
  image?: ImageAsset;
  /** External registration link (form, Unstop, etc.). */
  registrationUrl?: string;
  /** Body that organised the event, e.g. the college's IIC. */
  organizer?: string;
  /** e.g. "08:30 AM – 04:30 PM". */
  time?: string;
  /** e.g. "Hybrid (offline and online)". */
  format?: string;
  /** Speaker or resource person. */
  speaker?: string;
  /** Number of participants or teams, as recorded. */
  participation?: string;
  /** Longer description of what happened. */
  overview?: string;
  /** Key points: what happened, or what was covered. */
  highlights?: { heading: string; items: string[] };
  /** Ranked results for competitions. */
  results?: { place: string; name: string; teamLead: string }[];
  /** Event photographs. The first one is used as the cover. */
  photos?: ImageAsset[];
  /** Shown beneath the details, e.g. which facts are still being confirmed. */
  note?: string;
  /** Sample entries are labelled in the UI until replaced with real events. */
  isSample?: boolean;
};

export type GalleryItem = {
  id: string;
  /** Caption describing what the photo shows. */
  title: string;
  /** Used for the gallery filters — usually the event name. */
  category: string;
  /** Event the photo is from, with its date, shown under the caption. */
  source?: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square" | "tall";
  tone: Tone;
  image?: ImageAsset;
};

export type ResourceType =
  | "Guide"
  | "Course"
  | "Book"
  | "Article"
  | "Program"
  | "Tool";

export type Resource = {
  id: string;
  title: string;
  source: string;
  description: string;
  url: string;
  type: ResourceType;
};

export type ResourceCategory = {
  id: string;
  title: string;
  description: string;
  resources: Resource[];
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
};

export type FaqCategory = {
  id: string;
  title: string;
  faqs: Faq[];
};
