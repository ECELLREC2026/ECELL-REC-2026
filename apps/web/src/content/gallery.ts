import type { GalleryItem } from "./types";

/**
 * Gallery photographs. Add photos to `apps/web/public/images/...` and list
 * them here; filters are built automatically from each item's `category`.
 */
export const gallery: GalleryItem[] = [
  {
    id: "fe-group-1",
    title: "Group photo after the session",
    category: "Funding Essentials",
    source: "Funding Essentials for Student Startups · 29 August 2026",
    alt: "Attendees of the Funding Essentials session standing together for a group photo in a classroom",
    aspect: "landscape",
    tone: "mid",
    image: { src: "/images/events/funding-essentials/group-photo-1.jpg", alt: "Attendees of the Funding Essentials session standing together for a group photo in a classroom" },
  },
  {
    id: "fe-discussion-2",
    title: "A participant speaks during the discussion",
    category: "Funding Essentials",
    source: "Funding Essentials for Student Startups · 29 August 2026",
    alt: "A participant speaks while others listen at the discussion table",
    aspect: "portrait",
    tone: "mid",
    image: { src: "/images/events/funding-essentials/discussion-2.jpg", alt: "A participant speaks while others listen at the discussion table" },
  },
  {
    id: "fe-discussion-1",
    title: "Discussion around the table",
    category: "Funding Essentials",
    source: "Funding Essentials for Student Startups · 29 August 2026",
    alt: "Students seated along a table listen as a participant speaks during the discussion",
    aspect: "landscape",
    tone: "mid",
    image: { src: "/images/events/funding-essentials/discussion-1.jpg", alt: "Students seated along a table listen as a participant speaks during the discussion" },
  },
  {
    id: "fe-group-2",
    title: "Attendees in front of the boards",
    category: "Funding Essentials",
    source: "Funding Essentials for Student Startups · 29 August 2026",
    alt: "Group photo of the session's attendees in front of the classroom boards",
    aspect: "landscape",
    tone: "mid",
    image: { src: "/images/events/funding-essentials/group-photo-2.jpg", alt: "Group photo of the session's attendees in front of the classroom boards" },
  },
  {
    id: "fe-group-3",
    title: "Closing group photo",
    category: "Funding Essentials",
    source: "Funding Essentials for Student Startups · 29 August 2026",
    alt: "Another group photo of the attendees after the session",
    aspect: "landscape",
    tone: "mid",
    image: { src: "/images/events/funding-essentials/group-photo-3.jpg", alt: "Another group photo of the attendees after the session" },
  },
  {
    id: "symposium-welcome",
    title: "Welcoming our guest",
    category: "Entrepreneurship symposium",
    alt: "E-Cell REC members in E-Cell jackets on stage, welcoming a guest with a bouquet at an entrepreneurship symposium",
    aspect: "landscape",
    tone: "mid",
    image: { src: "/images/gallery/symposium-welcome.jpg", alt: "E-Cell REC members in E-Cell jackets on stage, welcoming a guest with a bouquet at an entrepreneurship symposium" },
  },
  {
    id: "team-group-photo",
    title: "With participants and guests",
    category: "Team",
    alt: "Students, faculty and guests posing together on stage in front of purple and white balloons",
    aspect: "landscape",
    tone: "mid",
    image: { src: "/images/gallery/team-group-photo.jpg", alt: "Students, faculty and guests posing together on stage in front of purple and white balloons" },
  },
];

/** Filter categories, in the order they first appear. */
export const galleryCategories = Array.from(new Set(gallery.map((g) => g.category)));
