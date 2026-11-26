/**
 * Premiere Pro auto-open, shared by the macOS desktop and the iOS home screen.
 *
 * The flag lives at module level so the auto-open happens at most once per
 * page load, even if the desktop/iOS view remounts (sleep, restart, or
 * resizing across the mobile breakpoint).
 */

/** Delay before Premiere Pro opens on its own if the visitor hasn't opened anything. */
export const AUTO_OPEN_DELAY_MS = 5000

/** Delay after Premiere Pro opens before the first video starts playing. */
export const AUTOPLAY_DELAY_MS = 1000

let consumed = false

/** True once the auto-open has fired or the visitor opened something themselves. */
export const isAutoOpenConsumed = () => consumed

/** Mark the auto-open as used up for this page load. */
export const consumeAutoOpen = () => {
  consumed = true
}
