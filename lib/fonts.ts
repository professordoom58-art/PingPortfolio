import localFont from "next/font/local"

/**
 * Self-hosted fonts (SIL Open Font License, from Google Fonts).
 *
 * These used to load through next/font/google, which downloads the font CSS
 * from Google during `next build`. On Vercel that download sometimes returns
 * a font URL next/font can't parse ("Cannot read properties of null (reading
 * '1')"), failing the whole build. Bundling the files removes that network
 * step entirely.
 *
 * Both are variable fonts (latin subset), so any weight in the range works.
 */

/** Manrope, 200–800. Used for "Contact me" and the Portfolio note text. */
export const manrope = localFont({
  src: "../app/fonts/manrope-latin-var.woff2",
  weight: "200 800",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
})

/** Caveat, 400–700. Handwritten accents: idle hints and the polaroid caption. */
export const caveat = localFont({
  src: "../app/fonts/caveat-latin-var.woff2",
  weight: "400 700",
  display: "swap",
  fallback: ["cursive"],
})
