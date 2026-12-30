import type { GalleryItem } from "./types";

/**
 * Gallery photographs. Add photos to `apps/web/public/images/...` and list
 * them here; filters are built automatically from each item's `category`.
 */
export const gallery: GalleryItem[] = [
  {
    id: "ideathon-group",
    title: "Ideathon 5.0 group photo",
    category: "Ideathon 5.0",
    source: "Ideathon 5.0 · 28 November 2026",
    alt: "Ideathon 5.0 participants and organisers standing around a long table in front of the event poster on screen",
    aspect: "landscape",
    tone: "mid",
    image: { src: "/images/events/ideathon-5/group-photo-wide.jpg", alt: "Ideathon 5.0 participants and organisers standing around a long table in front of the event poster on screen" },
  },
  {
    id: "ideathon-pitch",
    title: "A team presents its idea",
    category: "Ideathon 5.0",
    source: "Ideathon 5.0 · 28 November 2026",
    alt: "A student team presents its idea on screen while two people listen from the table at Ideathon 5.0",
    aspect: "portrait",
    tone: "mid",
    image: { src: "/images/events/ideathon-5/team-pitch.jpg", alt: "A student team presents its idea on screen while two people listen from the table at Ideathon 5.0" },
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
