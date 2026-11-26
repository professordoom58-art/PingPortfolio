"use client"

import type React from "react"
import { Caveat, Shantell_Sans } from "next/font/google"

/**
 * Small touches that make the Portfolio note feel hand-made:
 * a taped polaroid, a faint paper grain and marker highlights.
 * Shared by the desktop (components/apps/notes.tsx) and iOS
 * (components/ios/ios-notes.tsx) Notes apps.
 */

const handwritten = Caveat({ subsets: ["latin"], weight: ["600"], display: "swap" })

/**
 * Note body font: Shantell Sans is a print (not cursive) face whose letters
 * can bounce off the baseline (BNCE) and wobble in shape (INFM), so each
 * letter looks slightly mismatched without reading as handwriting.
 */
const noteFont = Shantell_Sans({
  subsets: ["latin"],
  axes: ["BNCE", "INFM"],
  display: "swap",
})

/**
 * Classes for the note description: the irregular font plus the dotted
 * notebook grid (see `.note-dots` in app/globals.css). `--grid` is both the
 * dot spacing and the line height, so every line sits on a row of dots.
 */
export const noteBodyClass = `${noteFont.className} note-dots`

/* ------------------------------------------------------------------ */
/* Marker highlights                                                   */
/* ------------------------------------------------------------------ */

/** Phrases that get a highlighter swipe, in the order they animate. */
export const HIGHLIGHT_PHRASES = ["BEST OF THE BEST", "First Step is you!"]

/** First swipe starts just after the note settles; each next one follows. */
const FIRST_DELAY_S = 0.55
const STAGGER_S = 0.45

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const HIGHLIGHT_PATTERN = new RegExp(`(${HIGHLIGHT_PHRASES.map(escapeRegExp).join("|")})`, "g")

function Marker({ children, order }: { children: React.ReactNode; order: number }) {
  return (
    <mark
      className="note-marker"
      style={{ animationDelay: `${FIRST_DELAY_S + order * STAGGER_S}s` }}
    >
      {children}
    </mark>
  )
}

/**
 * Wraps any highlight phrases in a line with an animated marker swipe and
 * hands every other piece of text to `renderRest` (which turns emails and
 * phone numbers into links).
 */
export function withHighlights(line: string, renderRest: (text: string) => React.ReactNode) {
  return line.split(HIGHLIGHT_PATTERN).map((part, index) => {
    const order = HIGHLIGHT_PHRASES.indexOf(part)
    if (order !== -1) {
      return (
        <Marker key={`hl-${index}`} order={order}>
          {part}
        </Marker>
      )
    }
    return <span key={`tx-${index}`}>{renderRest(part)}</span>
  })
}

/* ------------------------------------------------------------------ */
/* Paper grain                                                         */
/* ------------------------------------------------------------------ */

// Fractal noise tile: reads as paper fibre once faded right down.
const GRAIN_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220">
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix values="0 0 0 0 1  0 0 0 0 0.96  0 0 0 0 0.88  0 0 0 0.9 0"/></filter>
    <rect width="100%" height="100%" filter="url(#n)"/>
  </svg>`,
)

/** Faint paper grain laid over the note background. Place inside a `relative` parent. */
export function PaperTexture() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-[0.1] mix-blend-screen"
      style={{ backgroundImage: `url("data:image/svg+xml,${GRAIN_SVG}")` }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Taped polaroid                                                      */
/* ------------------------------------------------------------------ */

/** Avatar polaroid, tilted and taped. */
function Polaroid({ size }: { size: "sm" | "md" }) {
  const photo = size === "sm" ? "w-[62px]" : "w-[92px]"

  return (
    <figure className="note-polaroid relative">
      {/* Tape strip */}
      <span
        aria-hidden="true"
        className={`absolute left-1/2 z-10 -translate-x-1/2 -rotate-6 rounded-[2px] bg-[#f3e6c4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.25)] backdrop-blur-[1px] ${
          size === "sm" ? "-top-2 h-4 w-10" : "-top-2.5 h-5 w-12"
        }`}
      />
      <div
        className={`rounded-[3px] bg-[#f7f5f0] shadow-[0_10px_24px_rgba(0,0,0,0.45),0_2px_4px_rgba(0,0,0,0.3)] ${
          size === "sm" ? "p-1 pb-4" : "p-1.5 pb-5"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/avatar.png"
          alt="Mihir Suthar"
          draggable={false}
          className={`${photo} aspect-square select-none object-cover`}
        />
        <figcaption
          className={`${handwritten.className} absolute inset-x-0 bottom-0 text-center leading-5 text-zinc-700 ${
            size === "sm" ? "text-[11px]" : "text-[13px]"
          }`}
        >
          that&apos;s me :)
        </figcaption>
      </div>
    </figure>
  )
}

/**
 * Note title, centred, with the polaroid pinned just to its right.
 * The polaroid lives in the header row (not floated into the text), so the
 * description below keeps its full width.
 */
export function NoteHeader({
  title,
  size = "md",
  titleClassName,
}: {
  title: string
  size?: "sm" | "md"
  titleClassName: string
}) {
  return (
    <div
      className={`relative flex items-center justify-center ${
        size === "sm" ? "mb-3 min-h-[92px]" : "mb-4 min-h-[124px]"
      }`}
    >
      {/* The polaroid hangs off the title's right edge, so the title stays
          centred and the photo always sits right beside it. */}
      <div className="relative">
        <h1 className={titleClassName}>{title}</h1>
        <div
          className={`absolute left-full top-1/2 w-max -translate-y-1/2 ${size === "sm" ? "ml-3" : "ml-6"}`}
        >
          <Polaroid size={size} />
        </div>
      </div>
    </div>
  )
}
