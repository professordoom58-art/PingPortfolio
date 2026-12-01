"use client"

import { ExternalLink, Quote, Star } from "lucide-react"
import IOSBackButton from "@/components/ios/ios-back-button"
import IOSMailButton from "@/components/ios/ios-mail-button"
import { TESTIMONIALS } from "@/lib/testimonials"
import { IOS_APP_CHROME_TOP, IOS_APP_CONTENT_TOP } from "@/lib/ios-chrome"

interface TestimonialsProps {
  onBack?: () => void
  /** Opens the iOS "Get in touch" contact sheet. */
  onMail?: () => void
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")

/**
 * Testimonials app (opened from the Safari icon in the iOS dock).
 * Reviews live in lib/testimonials.ts.
 */
export default function IOSSafari({ onBack, onMail }: TestimonialsProps) {
  return (
    <div className={`min-h-full bg-[#111114] px-6 pb-10 ${IOS_APP_CONTENT_TOP} text-white`}>
      {/* Top fade (same as Notes): cards scroll away under the buttons instead of colliding with them. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-36 bg-gradient-to-b from-[#111114] via-[#111114]/90 to-transparent"
      />

      <div className={`fixed inset-x-6 ${IOS_APP_CHROME_TOP} z-50 flex items-center justify-between`}>
        {onBack ? <IOSBackButton onClick={onBack} /> : <span className="h-14 w-14" />}
        <IOSMailButton onClick={onMail} />
      </div>

      <div className="mb-6 mt-4">
        <h1 className="text-2xl font-bold">Testimonials</h1>
        <p className="text-sm text-zinc-400">What people say about working with me</p>
      </div>

      <ul className="space-y-4">
        {TESTIMONIALS.map((t, i) => (
          <li
            key={`${t.name}-${i}`}
            className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-[0_15px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <Quote className="h-5 w-5 text-white/30" aria-hidden="true" />
              {t.rating ? (
                <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      className={`h-3.5 w-3.5 ${s < t.rating! ? "fill-amber-400 text-amber-400" : "text-white/20"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              ) : null}
            </div>

            <blockquote className="text-[15px] leading-relaxed text-white/90">{t.quote}</blockquote>

            <div className="mt-4 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-white/25 to-white/5 text-sm font-semibold">
                {initials(t.name)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{t.name}</p>
                <p className="truncate text-xs text-zinc-400">{t.role}</p>
              </div>
              {t.link && (
                <a
                  href={t.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${t.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                >
                  <ExternalLink className="h-4 w-4 text-white/80" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
