/**
 * Contact / mail helpers.
 *
 * IMPORTANT: `mailto:` is NOT a reliable primary path. On machines with no
 * default mail handler registered, the browser shows an "open with" picker
 * (Brave / Chrome / ...), and a browser cannot compose mail — so the click
 * appears to do nothing. We therefore treat mailto as an optional extra and
 * lead with a copyable address plus web-compose links, which work everywhere.
 */

export const CONTACT_EMAIL = "pingmihir@outlook.com"

/** Default subject for every contact action across the site. */
export const CONTACT_SUBJECT = "Freelance Job Inquiry"

export function buildMailtoUrl(subject: string = CONTACT_SUBJECT, body?: string): string {
  const params = new URLSearchParams()
  if (subject) params.set("subject", subject)
  if (body) params.set("body", body)
  const query = params.toString()
  return `mailto:${CONTACT_EMAIL}${query ? `?${query}` : ""}`
}

/** Gmail web compose — opens a real draft in the browser. */
export function buildGmailUrl(subject: string = CONTACT_SUBJECT): string {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
    su: subject,
  })
  return `https://mail.google.com/mail/?${params.toString()}`
}

/** Outlook web compose — opens a real draft in the browser. */
export function buildOutlookUrl(subject: string = CONTACT_SUBJECT): string {
  const params = new URLSearchParams({
    to: CONTACT_EMAIL,
    subject,
  })
  return `https://outlook.live.com/mail/0/deeplink/compose?${params.toString()}`
}

/**
 * Best-effort handoff to a desktop mail client.
 *
 * Kept for the explicit "Open default mail app" action only — never fired
 * automatically, so visitors are not ambushed by an OS app picker.
 */
export function openMailto(subject: string = CONTACT_SUBJECT, body?: string): void {
  if (typeof document === "undefined") return

  const anchor = document.createElement("a")
  anchor.href = buildMailtoUrl(subject, body)
  anchor.rel = "noopener"
  anchor.style.display = "none"
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
}

/** Clipboard write with a legacy fallback for non-secure contexts. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the legacy path.
  }

  try {
    const input = document.createElement("textarea")
    input.value = text
    input.setAttribute("readonly", "")
    input.style.position = "fixed"
    input.style.opacity = "0"
    document.body.appendChild(input)
    input.select()
    const ok = document.execCommand("copy")
    document.body.removeChild(input)
    return ok
  } catch {
    return false
  }
}

/** Copy just the contact address. */
export function copyEmail(): Promise<boolean> {
  return copyText(CONTACT_EMAIL)
}
