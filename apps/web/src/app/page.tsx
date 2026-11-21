import { FinalCta } from "@/components/sections/FinalCta";
import { EventsHighlight } from "@/components/sections/home/EventsHighlight";
import { GalleryHighlights } from "@/components/sections/home/GalleryHighlights";
import { Hero } from "@/components/sections/home/Hero";
import { Statement } from "@/components/sections/home/Statement";
import { WhatWeDo } from "@/components/sections/home/WhatWeDo";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <Statement />
      <EventsHighlight />
      <GalleryHighlights />
      <FinalCta />
    </>
  );
}
