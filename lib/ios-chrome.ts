/**
 * iPhone chrome switches.
 *
 * The top bar (time, signal, WiFi, battery, Dynamic Island) is switched off for
 * now — nothing was deleted, so flipping this to `true` brings the bar back
 * along with the vertical space reserved for it on the home and app screens.
 */
export const IOS_STATUS_BAR_ENABLED = false

/** Vertical position of the floating back/mail buttons on app screens. */
export const IOS_APP_CHROME_TOP = IOS_STATUS_BAR_ENABLED ? "top-14" : "top-4"

/** Scroll padding that keeps app content clear of those buttons. */
export const IOS_APP_CONTENT_TOP = IOS_STATUS_BAR_ENABLED ? "pt-28" : "pt-24"
