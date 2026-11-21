"use client"

import { ExternalLink } from "lucide-react"

interface InstagramReelCardProps {
  /** Post shortcode from instagram.com/reel/<reelId>/ */
  reelId: string
  username: string
  /** Optional override for the external link. Defaults to the reel permalink. */
  reelUrl?: string
}

/**
 * Instagram's embed page is a white card: a 54px profile header, a 4:5 media
 * box (the 9:16 reel letterboxed between black pillars), then the white
 * caption/like/comment footer.
 *
 * Cropping alone can't hide the footer — at card width the media ends ~132px
 * above the 9:16 box's bottom, so the footer would still be inside the clip.
 * Instead the whole embed is scaled up to 151%, which makes the media fill the
 * box exactly (dropping the side pillars) and pushes the footer below the
 * clip. The offset keeps the media — not the white header — at the top edge.
 */
export default function InstagramReelCard({ reelId, username, reelUrl }: InstagramReelCardProps) {
  const href = reelUrl ?? `https://www.instagram.com/reel/${reelId}/`

  return (
    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0d0d12]">
      {/* Creator bar — the only Instagram chrome kept */}
      <div className="flex items-center justify-between border-b border-white/5 bg-[#12121a] px-4 py-2.5">
        <span className="truncate text-sm font-medium text-white/90">@{username}</span>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open @${username}'s reel on Instagram`}
          className="shrink-0 rounded-md p-1 text-purple-300/60 transition-colors hover:text-purple-200"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {/* Playable 9:16 video, cropped out of Instagram's white card */}
      <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
        <iframe
          src={`https://www.instagram.com/reel/${reelId}/embed/`}
          title={`Instagram reel by @${username}`}
          scrolling="no"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          className="pointer-events-auto absolute left-0 w-full origin-top"
          style={{ top: "-82px", height: "calc(100% + 260px)", transform: "scale(1.51)" }}
        />
      </div>
    </div>
  )
}
