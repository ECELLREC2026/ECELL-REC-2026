import { FinalCta } from "@/components/sections/FinalCta";
import { EventsHighlight } from "@/components/sections/home/EventsHighlight";
import { FeaturedInitiatives } from "@/components/sections/home/FeaturedInitiatives";
import { GalleryHighlights } from "@/components/sections/home/GalleryHighlights";
import { Hero } from "@/components/sections/home/Hero";
import { Impact } from "@/components/sections/home/Impact";
import { Intro } from "@/components/sections/home/Intro";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedInitiatives />
      <EventsHighlight />
      <GalleryHighlights />
      <Impact />
      <FinalCta />
    </>
  );
}
