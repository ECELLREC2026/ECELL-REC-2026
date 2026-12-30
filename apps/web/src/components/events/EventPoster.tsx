import Image from "next/image";
import type { PosterAsset } from "@/content/types";

/** An event poster, shown whole at its own proportions so no text is cropped. */
export function EventPoster({ poster, sizes }: { poster: PosterAsset; sizes: string }) {
  return (
    <Image
      src={poster.src}
      alt={poster.alt}
      width={poster.width}
      height={poster.height}
      sizes={sizes}
      className="h-auto w-full rounded-sm"
    />
  );
}
