import { FinalCta } from "@/components/sections/FinalCta";
import { EventsHighlight } from "@/components/sections/home/EventsHighlight";
import { GalleryHighlights } from "@/components/sections/home/GalleryHighlights";
import { Hero } from "@/components/sections/home/Hero";
import { PopBand } from "@/components/sections/home/PopBand";
import { Programs } from "@/components/sections/home/Programs";
import { Story } from "@/components/sections/home/Story";
import { Edge } from "@/components/ui/Edge";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <PopBand />
      <Programs />
      <div className="bg-paper">
        <Edge shape="arch" className="-mb-px text-sand" />
      </div>
      <EventsHighlight />
      <div className="bg-sand">
        <Edge shape="dip" className="-mb-px text-paper" />
      </div>
      <GalleryHighlights />
      <FinalCta />
    </>
  );
}
