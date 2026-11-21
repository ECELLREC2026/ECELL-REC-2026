import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { gallery, galleryCategories } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from E-Cell REC events, workshops and the team behind them.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Gallery"
        tone="light"
        titleLines={[
          "Moments",
          "worth",
          <span key="b" className="accent text-iris">building on.</span>,
        ]}
        intro="Packed rooms, whiteboards full of ideas and the people who make it happen. Official photographs are coming soon — these frames are placeholders."
      />

      <section aria-label="Photo gallery" className="bg-paper pb-24 md:pb-32">
        <div className="container-x border-t border-ink/10 pt-12">
          <GalleryGrid items={gallery} categories={galleryCategories} />
        </div>
      </section>

      <FinalCta
        title={
          <>
            Be in the <span className="accent">next frame.</span>
          </>
        }
      />
    </>
  );
}
