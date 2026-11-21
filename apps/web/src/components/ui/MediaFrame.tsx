import Image from "next/image";
import type { ImageAsset, Tone } from "@/content/types";
import { cn } from "@/lib/cn";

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
};

const placeholderTone: Record<Tone, string> = {
  light: "bg-sand text-muted",
  mid: "bg-stone text-ink/60",
  dark: "bg-charcoal text-muted-dark",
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
}: MediaFrameProps) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden bg-sand", className)}>
        <Image
          src={image.src}
          alt={image.alt || alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-cover",
            zoomOnHover && "transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]",
          )}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("relative flex items-end overflow-hidden p-4", placeholderTone[tone], className)}
    >
      <span aria-hidden className="text-sm">
        {label ?? "Photo to be added"}
      </span>
    </div>
  );
}
