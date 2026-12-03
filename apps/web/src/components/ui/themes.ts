/** Colour themes for comparison; values mirror app/themes.css. */
//any choice of colors, make a comment before u change anything...or create a pull request before merging, get approval
// we chose plum or smoky...i think smoky is the right fit but plum is more duky but i like the lilac and grape more, pop of color, but without a doubt..smoky is the only option we have because it's professional, less of an accent color the pirple was, moreover everyone wants a professional look so we gonna give em smoky even though by argument, i love pop of colors
// Swatches: paper, sand, charcoal, orchid, periwinkle, accent.
export const themes = [
  { id: "ultraviolet", label: "Ultraviolet", note: "The current palette", swatch: ["oklch(0.86 0.09 300)", "oklch(0.965 0.02 300)", "oklch(0.3 0.13 292)", "oklch(0.76 0.13 340)", "oklch(0.78 0.1 268)", "oklch(0.42 0.19 293)"] },
  { id: "lilac", label: "Lilac mist", note: "Paler and airier, plum bands", swatch: ["oklch(0.92 0.05 305)", "oklch(0.98 0.012 305)", "oklch(0.32 0.11 310)", "oklch(0.8 0.11 350)", "oklch(0.83 0.08 280)", "oklch(0.45 0.17 310)"] },
  { id: "grape", label: "Grape soda", note: "Louder, more saturated", swatch: ["oklch(0.8 0.12 305)", "oklch(0.96 0.025 305)", "oklch(0.27 0.14 298)", "oklch(0.78 0.16 345)", "oklch(0.8 0.1 250)", "oklch(0.38 0.2 298)"] },
  { id: "plum", label: "Plum dusk", note: "Dusty and muted, rose pops", swatch: ["oklch(0.85 0.045 320)", "oklch(0.96 0.015 320)", "oklch(0.29 0.07 320)", "oklch(0.78 0.08 10)", "oklch(0.79 0.05 280)", "oklch(0.42 0.12 330)"] },
  { id: "iris", label: "Iris", note: "Cooler, blue-violet", swatch: ["oklch(0.86 0.07 280)", "oklch(0.965 0.016 280)", "oklch(0.29 0.12 275)", "oklch(0.78 0.11 315)", "oklch(0.82 0.09 230)", "oklch(0.43 0.18 275)"] },
  { id: "cloud", label: "Cloud & ink", note: "Neutral: cloud white, near-black, one purple", swatch: ["oklch(0.975 0.005 300)", "oklch(0.935 0.01 300)", "oklch(0.17 0.015 295)", "oklch(0.74 0.13 300)", "oklch(0.88 0.04 300)", "oklch(0.47 0.2 295)"] },
  { id: "smoke", label: "Smoke & violet", note: "Neutral: grey-lilac page, black bands, violet pops", swatch: ["oklch(0.92 0.012 300)", "oklch(0.985 0.004 300)", "oklch(0.14 0.01 300)", "oklch(0.8 0.09 300)", "oklch(0.9 0.03 290)", "oklch(0.4 0.17 300)"] },
  { id: "mono", label: "Monochrome", note: "Neutral: black, white and grey; purple only in links", swatch: ["oklch(0.97 0 0)", "oklch(0.92 0.003 300)", "oklch(0.13 0.004 300)", "oklch(0.84 0.004 300)", "oklch(0.92 0.003 300)", "oklch(0.44 0.19 298)"] },
] as const;

export type ThemeId = (typeof themes)[number]["id"];
export const STORAGE_KEY = "ecell-theme";
export const isTheme = (v: string | null): v is ThemeId => themes.some((t) => t.id === v);

/** Inline script for <head>: applies the saved theme before first paint. */
export const themeBootScript = `try{var q=new URLSearchParams(location.search).get("theme");var t=q||localStorage.getItem("${STORAGE_KEY}");if(q)localStorage.setItem("${STORAGE_KEY}",q);if(t&&t!=="ultraviolet")document.documentElement.dataset.theme=t}catch(e){}`;

