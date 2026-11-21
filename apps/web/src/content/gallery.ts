import type { GalleryCategory, GalleryItem } from "./types";

export const galleryCategories: GalleryCategory[] = [
  "Events",
  "Workshops",
  "Team",
  "Campus",
];

/**
 * PLACEHOLDER gallery. Official photographs will replace these.
 * Add photos to `apps/web/public/images/gallery/` and set
 * `image: { src: "/images/gallery/file.jpg", alt: "Describe the photo" }`.
 */
export const gallery: GalleryItem[] = [
  { id: "g-01", title: "Pitch session", category: "Events", alt: "Placeholder for a photo of a pitch session", aspect: "landscape", tone: "iris" },
  { id: "g-02", title: "Whiteboard ideation", category: "Workshops", alt: "Placeholder for a photo of students ideating at a whiteboard", aspect: "portrait", tone: "lavender" },
  { id: "g-03", title: "Core team meet", category: "Team", alt: "Placeholder for a photo of the core team", aspect: "square", tone: "ink" },
  { id: "g-04", title: "Campus evenings", category: "Campus", alt: "Placeholder for a photo of the campus", aspect: "tall", tone: "plum" },
  { id: "g-05", title: "Speaker on stage", category: "Events", alt: "Placeholder for a photo of a guest speaker on stage", aspect: "portrait", tone: "mist" },
  { id: "g-06", title: "Prototype review", category: "Workshops", alt: "Placeholder for a photo of a prototype review", aspect: "landscape", tone: "plum" },
  { id: "g-07", title: "Volunteers briefing", category: "Team", alt: "Placeholder for a photo of volunteers before an event", aspect: "landscape", tone: "iris" },
  { id: "g-08", title: "Audience Q&A", category: "Events", alt: "Placeholder for a photo of audience questions", aspect: "square", tone: "ink" },
  { id: "g-09", title: "Sticky-note wall", category: "Workshops", alt: "Placeholder for a photo of a sticky-note wall", aspect: "tall", tone: "lavender" },
  { id: "g-10", title: "Campus walkway", category: "Campus", alt: "Placeholder for a photo of a campus walkway", aspect: "landscape", tone: "mist" },
  { id: "g-11", title: "Team huddle", category: "Team", alt: "Placeholder for a photo of a team huddle", aspect: "portrait", tone: "plum" },
  { id: "g-12", title: "Demo table", category: "Events", alt: "Placeholder for a photo of a demo table", aspect: "square", tone: "iris" },
];
