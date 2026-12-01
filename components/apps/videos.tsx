"use client"

import { useEffect, useState } from "react"
import InstagramReelCard from "@/components/InstagramReelCard"
import PortfolioAppShell, { type PortfolioAppProps } from "@/components/apps/portfolio-app-shell"
import { AUTOPLAY_DELAY_MS } from "@/lib/auto-open"
import { VIDEO_CATEGORIES, VIDEOS, type VideoCategory } from "@/lib/portfolio-media"

/** The video that starts playing shortly after the app opens. */
const FIRST_EMBED_TITLE = VIDEOS.find((video) => "embed" in video)?.title

/**
 * Adds YouTube autoplay params. Browsers only allow sound after a click, so
 * the video starts muted when the visitor hasn't interacted with the page
 * yet (e.g. when the app opened on its own).
 */
function withAutoplay(embed: string, muted: boolean) {
  const url = new URL(embed)
  url.searchParams.set("autoplay", "1")
  url.searchParams.set("playsinline", "1")
  if (muted) url.searchParams.set("mute", "1")
  return url.toString()
}

export default function Videos(props: PortfolioAppProps) {
  const [category, setCategory] = useState<VideoCategory>("long")
  // null until the autoplay delay passes; then whether to start muted.
  const [autoplayMuted, setAutoplayMuted] = useState<boolean | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasInteracted =
        typeof navigator !== "undefined" && navigator.userActivation?.hasBeenActive === true
      setAutoplayMuted(!hasInteracted)
    }, AUTOPLAY_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  const visible = VIDEOS.filter((video) => video.category === category)

  return (
    <PortfolioAppShell
      {...props}
      icon="/videos-camera-icon.webp"
      title="Videos"
    >
      <div
        role="tablist"
        aria-label="Video category"
        className="mb-6 flex w-full gap-1 rounded-full border border-white/10 bg-white/5 p-1 sm:w-fit"
      >
        {VIDEO_CATEGORIES.map(({ value, label }) => {
          const isActive = category === value
          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setCategory(value)}
              className={`flex-1 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:flex-none ${
                isActive ? "bg-white/15 text-white" : "text-white/55 hover:text-white"
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="space-y-8">
        {visible.map((video) => {
          const caption = (
            <p className="mt-2 px-1 text-[13px] leading-relaxed text-white/60">
              {video.note}
            </p>
          )

          if ("reel" in video) {
            return (
              <div key={video.title}>
                <InstagramReelCard reelId={video.reel.id} username={video.reel.username} />
                {caption}
              </div>
            )
          }

          const src =
            autoplayMuted !== null && video.title === FIRST_EMBED_TITLE
              ? withAutoplay(video.embed, autoplayMuted)
              : video.embed

          return (
            <div key={video.title}>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d11] shadow-[0_15px_40px_rgba(0,0,0,0.45)]">
                <iframe
                  className="block aspect-video w-full"
                  src={src}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              {caption}
            </div>
          )
        })}
      </div>
    </PortfolioAppShell>
  )
}
