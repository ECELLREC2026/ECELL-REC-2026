import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/layout/PageHero";
import { gallery, galleryCategories } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs from entrepreneurship events at Raghu Engineering College.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        titleLines={["Photos from", "our sessions."]}
        intro="Photographs from the Funding Essentials for Student Startups session on 29 August 2026. Photos from more events will be added as they're collected."
      />
      <section aria-label="Photo gallery" className="bg-paper pb-24 md:pb-32">
        <div className="container-x">
          <GalleryGrid items={gallery} categories={galleryCategories} />
        </div>
      </section>
    </>
  );
}
