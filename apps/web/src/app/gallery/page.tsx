import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/layout/PageHero";
import { gallery, galleryCategories } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs from E-Cell REC events, workshops and the team.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        titleLines={["Photos from", "E-Cell REC."]}
        intro="Events, workshops, the team and campus. The official photographs are being collected, so each frame below shows the photo that will go there."
      />
      <section aria-label="Photo gallery" className="bg-paper pb-24 md:pb-32">
        <div className="container-x">
          <GalleryGrid items={gallery} categories={galleryCategories} />
        </div>
      </section>
    </>
  );
}
