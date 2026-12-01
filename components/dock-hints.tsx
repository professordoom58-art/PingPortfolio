"use client"

import { useEffect, useState } from "react"
import { caveat } from "@/lib/fonts"

/**
 * Idle handwritten hints for the macOS dock.
 *
 * Each hint is rendered *inside* its target icon's dock slot (see
 * components/dock.tsx), so the arrow tip is anchored to the icon itself rather
 * than to a hard-coded page offset. Adding, removing, or resizing dock icons
 * therefore can never misalign the arrows again.
 */

// KILLSWITCH: Set to false to disable the idle hints entirely.
export const ENABLE_IDLE_HINTS = true

/** How long the desktop must sit untouched before the hints appear. */
const IDLE_DELAY = 3000

const ACTIVITY_EVENTS = ["mousemove", "mousedown", "keydown", "touchstart", "wheel"] as const

/** True once the visitor has been idle for IDLE_DELAY while `enabled`. */
export function useIdleHints(enabled: boolean): boolean {
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    if (!enabled) {
      setIdle(false)
      return
    }

    let timer: ReturnType<typeof setTimeout>
    const reset = () => {
      setIdle(false)
      clearTimeout(timer)
      timer = setTimeout(() => setIdle(true), IDLE_DELAY)
    }

    ACTIVITY_EVENTS.forEach((event) => window.addEventListener(event, reset, { passive: true }))
    reset()

    return () => {
      ACTIVITY_EVENTS.forEach((event) => window.removeEventListener(event, reset))
      clearTimeout(timer)
    }
  }, [enabled])

  return idle
}

/* Hand-drawn chalk stroke, shared by the squiggle and the arrowhead. */
const ARROW = {
  fill: "none",
  stroke: "rgba(255, 255, 255, 0.85)",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

export interface DockHint {
  label: string
  /** Slight hand-written lean, in degrees. */
  tilt: number
  /** Horizontal shift of the label from the icon centre, in px. */
  labelShift: number
  svg: { w: number; h: number }
  /** Squiggle path; it always ends at (w / 2, h), i.e. the icon centre. */
  d: string
  /** Open "V" arrowhead drawn at that same tip. */
  head: string
  /**
   * Extra lift above the dock's top edge, in px. 18px clears the dock's own
   * vertical padding so the tip floats just above the icon it points at.
   */
  lift: number
}

/**
 * Every squiggle is a chain of cubic Beziers whose anchors share a tangent
 * (C1 continuous, so there are no kinks). The final segment always ends with
 *   c2 = (w / 2, h - 26)
 * so the curve arrives on a perfectly vertical tangent, straight into the
 * vertex of the arrowhead drawn at (w / 2, h) — the icon's centre line.
 *
 * Because the tip is horizontally centred in each SVG, and the wrapper is
 * centred on the icon slot, the tip always lands on the icon's centre.
 *
 * Labels: Mail and Videos are only one icon apart, so their labels are pushed
 * in opposite directions and their SVGs differ in height (~20px), keeping the
 * two lines of handwriting far apart at every desktop width.
 */
export const DOCK_HINTS: Record<string, DockHint> = {
  mail: {
    label: "email me!",
    tilt: 4,
    // Starts the label over the top-left of the squiggle, which curves
    // down-and-right into the Mail icon.
    labelShift: -92,
    svg: { w: 300, h: 164 },
    d: "M 58 8 C 72 15, 94 22, 85 35 C 76 48, 56 48, 65 61 C 74 74, 110 74, 118 90 C 126 106, 150 138, 150 164",
    head: "M 143 155 L 150 164 L 157 155",
    lift: 18,
  },
  videos: {
    label: "watch my edits",
    tilt: -4,
    // Mirror of the Mail hint: label up-and-right, squiggle sweeps back
    // down-and-left into the Videos icon.
    labelShift: 30,
    svg: { w: 300, h: 144 },
    d: "M 232 8 C 218 15, 196 22, 205 35 C 214 48, 236 46, 228 59 C 220 72, 188 74, 182 90 C 176 106, 150 120, 150 144",
    head: "M 143 135 L 150 144 L 157 135",
    lift: 18,
  },
  spotify: {
    label: "listen to some music",
    tilt: 3,
    // Taller than the Videos hint so the two lines of handwriting sit on
    // different levels, and shifted left so it never clips the right edge.
    labelShift: 45,
    svg: { w: 320, h: 190 },
    d: "M 118 8 C 104 16, 76 20, 84 34 C 92 48, 126 48, 134 62 C 142 76, 110 80, 118 96 C 126 112, 160 150, 160 190",
    head: "M 153 181 L 160 190 L 167 181",
    lift: 18,
  },
}

/**
 * Absolutely positioned annotation. Its parent must be `position: relative`
 * (the dock icon slot); `bottom: 100%` pins the arrow tip just above the icon.
 */
export function DockHint({ hint, visible }: { hint: DockHint; visible: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-full left-1/2 flex -translate-x-1/2 select-none flex-col items-center transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ marginBottom: hint.lift }}
    >
      <span
        className={`${caveat.className} whitespace-nowrap text-xl text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-2xl`}
        style={{ transform: `translateX(${hint.labelShift}px) rotate(${hint.tilt}deg)` }}
      >
        {hint.label}
      </span>

      {/*
        The SVG's bottom edge IS the arrow tip (viewBox height === tip y), so
        the wrapper's `bottom: 100%` + lift puts the tip exactly on the icon's
        centre line, just above the dock. `overflow-visible` keeps the 2.2px
        stroke from being clipped at the viewBox edge.
      */}
      <svg
        className="mt-1 overflow-visible"
        width={hint.svg.w}
        height={hint.svg.h}
        viewBox={`0 0 ${hint.svg.w} ${hint.svg.h}`}
        fill="none"
      >
        <path d={hint.d} {...ARROW} />
        <path d={hint.head} {...ARROW} />
      </svg>
    </div>
  )
}
