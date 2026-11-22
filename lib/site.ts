/**
 * Canonical public URL of the site, used for SEO (canonical link, sitemap,
 * Open Graph image URLs, structured data).
 *
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://mihirsuthar.com) in your hosting
 * env vars. On Vercel it falls back to the production domain automatically.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "")

export const SITE_NAME = "Mihir Suthar"
export const SITE_TITLE = "Mihir Suthar — Video Editor & Motion Designer"
export const SITE_DESCRIPTION =
  "Mihir Suthar is a video editor and motion designer who edits retention-focused YouTube explainers, gaming videos, and 2D motion graphics in Premiere Pro & After Effects."
export const CONTACT_EMAIL = "pingmihir@outlook.com"

export const SOCIAL_LINKS = [
  "https://www.youtube.com/@Cactuxbeer",
  "https://www.instagram.com/cactuxbeer/",
  "https://github.com/pingmihirornot",
]
