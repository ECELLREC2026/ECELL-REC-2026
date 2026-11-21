import Image from "next/image";
import type { ImageAsset, Tone } from "@/content/types";
import { cn } from "@/lib/cn";

type MediaFrameProps = {
  image?: ImageAsset;
  /** Used for the placeholder's accessible label when no image is set. */
  alt: string;
  tone?: Tone;
  /** Picks one of the placeholder compositions. */
  seed?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Short caption printed on the placeholder. */
  label?: string;
  /** Scale the media when an ancestor with `group` is hovered. */
  zoomOnHover?: boolean;
};

const palettes: Record<Tone, { bg: string; shape: string; line: string; text: string }> = {
  iris: {
    bg: "linear-gradient(140deg, #7b5cff 0%, #5531f0 45%, #2a1677 100%)",
    shape: "#c4b5fd",
    line: "rgba(255,255,255,0.35)",
    text: "text-white/80",
  },
  lavender: {
    bg: "linear-gradient(160deg, #ebe5ff 0%, #cbbcff 55%, #a48dff 100%)",
    shape: "#6a45ff",
    line: "rgba(42,22,119,0.25)",
    text: "text-plum/70",
  },
  ink: {
    bg: "linear-gradient(150deg, #24202f 0%, #14121b 60%, #0b0a10 100%)",
    shape: "#6a45ff",
    line: "rgba(196,181,253,0.25)",
    text: "text-paper/60",
  },
  plum: {
    bg: "linear-gradient(135deg, #34206a 0%, #1b1233 60%, #0e0a1c 100%)",
    shape: "#c4b5fd",
    line: "rgba(196,181,253,0.3)",
    text: "text-lavender/80",
  },
  mist: {
    bg: "linear-gradient(160deg, #f7f5fc 0%, #e8e2f5 60%, #d8cff0 100%)",
    shape: "#6a45ff",
    line: "rgba(11,10,16,0.15)",
    text: "text-ink/55",
  },
};

/** Abstract compositions that stand in for photography. */
function PlaceholderArt({ variant, shape, line }: { variant: number; shape: string; line: string }) {
  switch (variant % 4) {
    case 0:
      return (
        <>
          <circle cx="300" cy="90" r="120" fill={shape} opacity="0.85" />
          <circle cx="300" cy="90" r="160" fill="none" stroke={line} strokeWidth="1.5" />
          <circle cx="300" cy="90" r="200" fill="none" stroke={line} strokeWidth="1.5" />
          <rect x="40" y="200" width="90" height="90" fill="none" stroke={line} strokeWidth="1.5" />
        </>
      );
    case 1:
      return (
        <>
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1={-120 + i * 40} y1="320" x2={60 + i * 40} y2="-20" stroke={line} strokeWidth="1.5" />
          ))}
          <circle cx="110" cy="190" r="70" fill={shape} opacity="0.9" />
        </>
      );
    case 2:
      return (
        <>
          {Array.from({ length: 8 }, (_, r) =>
            Array.from({ length: 11 }, (_, c) => (
              <circle key={`${r}-${c}`} cx={20 + c * 38} cy={20 + r * 38} r="1.8" fill={line} />
            )),
          )}
          <path d="M -20 300 A 240 240 0 0 1 420 300" fill="none" stroke={shape} strokeWidth="38" opacity="0.85" />
        </>
      );
    default:
      return (
        <>
          <rect x="60" y="150" width="46" height="150" fill={shape} opacity="0.55" />
          <rect x="130" y="100" width="46" height="200" fill={shape} opacity="0.7" />
          <rect x="200" y="60" width="46" height="240" fill={shape} opacity="0.85" />
          <rect x="270" y="20" width="46" height="280" fill={shape} />
          <line x1="20" y1="300" x2="380" y2="300" stroke={line} strokeWidth="1.5" />
        </>
      );
  }
}

/**
 * Renders an optimized image when `image` is provided, otherwise a designed
 * placeholder. Swapping in real photos only requires updating content data.
 * The parent controls the size; this fills it.
 */
export function MediaFrame({
  image,
  alt,
  tone = "iris",
  seed = 0,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  label,
  zoomOnHover,
}: MediaFrameProps) {
  const zoom = zoomOnHover
    ? "transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
    : "";

  if (image) {
    return (
      <div className={cn("relative overflow-hidden bg-mist", className)}>
        <Image
          src={image.src}
          alt={image.alt || alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", zoom)}
        />
      </div>
    );
  }

  const palette = palettes[tone];
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("relative overflow-hidden", className)}
    >
      <div className={cn("absolute inset-0", zoom)} style={{ background: palette.bg }}>
        <svg
          aria-hidden
          viewBox="0 0 400 300"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full"
        >
          <PlaceholderArt variant={seed} shape={palette.shape} line={palette.line} />
        </svg>
      </div>
      <span
        aria-hidden
        className={cn(
          "absolute bottom-3 left-3 font-mono text-[0.625rem] uppercase tracking-[0.18em]",
          palette.text,
        )}
      >
        {label ?? "Photo placeholder"}
      </span>
    </div>
  );
}
