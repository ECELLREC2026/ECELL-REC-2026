import Image from "next/image";
import type { ImageAsset, Tone } from "@/content/types";
import { cn } from "@/lib/cn";
import { ParallaxFill } from "@/components/motion/Parallax";

type MediaFrameProps = {
  image?: ImageAsset;
  /** Accessible description, also used for the placeholder. */
  alt: string;
  tone?: Tone;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Text printed on the placeholder, e.g. "Photo: pitch session". */
  label?: string;
  /** Scale the image slightly when an ancestor with `group` is hovered. */
  zoomOnHover?: boolean;
  /** Let the photo drift inside its frame on scroll (default on). */
  parallax?: boolean;
  /**
   * Violet tint: the photo is shown in the site's hue and returns to full
   * colour when an ancestor with `group` is hovered or focused. Keeps photos
   * from different phones and lighting looking like one set. On phones, which
   * have no hover, photos are always in full colour.
   */
  tint?: boolean;
  /** Show the whole photo, uncropped, below the lg breakpoint (the gallery viewer). */
  containOnSmall?: boolean;
  /** Short text for the placeholder, e.g. initials. Shown large. */
  monogram?: string;
};

const placeholderTone: Record<Tone, string> = {
  light: "bg-sand text-muted",
  mid: "bg-stone text-muted",
  dark: "bg-charcoal text-paper",
};

/**
 * Shows an optimized photo when `image` is set; otherwise a plain, solid
 * placeholder that says which photo belongs there. The parent sets the size.
 */
export function MediaFrame({
  image,
  alt,
  tone = "light",
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  label,
  zoomOnHover,
  parallax = true,
  tint,
  containOnSmall,
  monogram,
}: MediaFrameProps) {
  if (image) {
    const img = (
      <Image
        src={image.src}
        alt={image.alt || alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          containOnSmall ? "object-contain lg:object-cover" : "object-cover",
          zoomOnHover && "transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]",
          tint &&
            "grayscale phone:grayscale-0 transition-[filter] duration-500 group-hover:grayscale-0 group-focus-within:grayscale-0",
        )}
      />
    );
    return (
      <div className={cn("relative overflow-hidden", containOnSmall ? "lg:bg-sand" : "bg-sand", className)}>
        {parallax ? <ParallaxFill>{img}</ParallaxFill> : img}
        {tint && (
          // `color` blend keeps the photo's light and shade, swaps in our hue.
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-accent phone:hidden mix-blend-color transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0"
          />
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("relative flex items-end overflow-hidden p-4", placeholderTone[tone], className)}
    >
      {monogram && (
        <span aria-hidden className="absolute inset-0 grid place-items-center font-display text-[clamp(3rem,8vw,6rem)] font-semibold text-paper">
          {monogram}
        </span>
      )}
      <span aria-hidden className="relative text-sm">
        {label ?? "Photo to be added"}
      </span>
    </div>
  );
}
