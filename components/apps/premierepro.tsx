"use client"

import { useEffect, useState } from "react"
import { AUTOPLAY_DELAY_MS } from "@/lib/auto-open"
import Image from "next/image"
import { openMailto } from "@/lib/mailto"
import {
  FolderOpen,
  GraduationCap,
  Home,
  LayoutTemplate,
  Mail,
  Video,
} from "lucide-react"
import IOSBackButton from "@/components/ios/ios-back-button"
import IOSMailButton from "@/components/ios/ios-mail-button"
import InstagramReelCard from "@/components/InstagramReelCard"
import { IOS_APP_CHROME_TOP, IOS_APP_CONTENT_TOP } from "@/lib/ios-chrome"
import type { AppWindow } from "@/types"

interface PremiereProProps {
  isMobile?: boolean
  hideAdobeHeader?: boolean
  onBack?: () => void
  /** Opens the iOS "Get in touch" contact sheet (mobile header only). */
  onMail?: () => void
  /** Lets Connect launch the desktop Mail app (the contact sheet) on macOS. */
  onOpenApp?: (app: AppWindow) => void
}

const WORKSPACES = ["Home", "Edit", "Color", "Export"] as const

const NAV_ITEMS = [
  { label: "Home", icon: Home },
  { label: "Projects", icon: FolderOpen },
  { label: "Templates", icon: LayoutTemplate },
  { label: "Learn", icon: GraduationCap },
] as const

type VideoFormat = "long" | "short"

const VIDEO_FORMATS = [
  { value: "long", label: "Long-form" },
  { value: "short", label: "Short-form" },
] as const

/**
 * Showcase videos.
 *
 * Paste your own links here. Convert a share link to an embed link first:
 *   https://youtu.be/VIDEO_ID  ->  https://www.youtube.com/embed/VIDEO_ID?rel=0
 *
 * Instagram reels use a `reel` entry instead and render through
 * <InstagramReelCard />, which crops Instagram's white chrome away.
 *
 * `format` decides which tab (Long-form or Short-form) the video appears under.
 */
const PREMIERE_VIDEOS: {
  title: string
  embed?: string
  format: VideoFormat
  reel?: { id: string; username: string }
}[] = [
  {
    title: "Motion Graphics B-Roll",
    embed: "https://www.youtube.com/embed/DLnQ8GkaMhA?rel=0",
    format: "long",
  },
  {
    title: "GTA 6 Compilation #1",
    embed: "https://www.youtube.com/embed/m7vVYCK8CEs?rel=0",
    format: "long",
  },
  {
    title: "Why GTA VI took 13 years and costs $2 BILLION",
    embed: "https://www.youtube.com/embed/rFEznf7PKvU?rel=0",
    format: "long",
  },
  {
    title: "Instagram Reel #1",
    format: "short",
    reel: { id: "DgZUibKh6jr", username: "antiqlo" },
  },
  {
    title: "Instagram Reel #2",
    format: "short",
    reel: { id: "DY4h0pBRxjW", username: "mht.chawla" },
  },
  {
    title: "Instagram Reel #3",
    format: "short",
    reel: { id: "DYw-y-kg4QY", username: "mht.chawla" },
  },
]

const SERVICES = [
  "Long-Form YouTube",
  "Reels & Shorts",
  "Retention Pacing",
  "Sound Design",
] as const

const MUTED = "text-zinc-400"

/** The video that starts playing shortly after Premiere Pro opens. */
const FIRST_EMBED_TITLE = PREMIERE_VIDEOS.find((video) => video.embed)?.title

/**
 * Adds YouTube autoplay params. Browsers only allow sound without a click
 * first, so the video starts muted when the visitor hasn't interacted with
 * the page yet (e.g. when Premiere opened on its own).
 */
function withAutoplay(embed: string, muted: boolean) {
  const url = new URL(embed)
  url.searchParams.set("autoplay", "1")
  url.searchParams.set("playsinline", "1")
  if (muted) url.searchParams.set("mute", "1")
  return url.toString()
}

export default function PremierePro({
  isMobile = false,
  hideAdobeHeader = false,
  onBack,
  onMail,
  onOpenApp,
}: PremiereProProps) {
  const [activeNav, setActiveNav] = useState<string>("Home")
  const [activeWorkspace, setActiveWorkspace] = useState<string>("Home")
  const [activeFormat, setActiveFormat] = useState<VideoFormat>("long")
  // null until the autoplay delay passes; then whether to start muted.
  const [autoplayMuted, setAutoplayMuted] = useState<boolean | null>(null)

  // Start the first video a moment after the app opens.
  useEffect(() => {
    const timer = setTimeout(() => {
      const hasInteracted =
        typeof navigator !== "undefined" && navigator.userActivation?.hasBeenActive === true
      setAutoplayMuted(!hasInteracted)
    }, AUTOPLAY_DELAY_MS)
    return () => clearTimeout(timer)
  }, [])

  const visibleVideos = PREMIERE_VIDEOS.filter((video) => video.format === activeFormat)

  const handleConnect = () => {
    // iOS: surface the contact sheet. macOS: open the Mail app, which is that
    // same sheet. Only fall back to a mailto handoff when neither is wired up.
    if (onMail) {
      onMail()
      return
    }
    if (onOpenApp) {
      onOpenApp({
        id: "mail",
        title: "Mail",
        component: "Mail",
        position: { x: 0, y: 0 },
        size: { width: 850, height: 600 },
        innerHeight: typeof window !== "undefined" ? window.innerHeight : 600,
      })
      return
    }
    openMailto()
  }

  return (
    <div
      className={`flex flex-col bg-[#141414] text-white ${
        isMobile ? "min-h-full" : "h-full"
      }`}
    >
      {/* Unified macOS toolbar (single header, no redundant app bar) */}
      {!hideAdobeHeader && (
        <div className="flex h-12 shrink-0 items-center gap-3 border-b border-white/10 bg-[#1f1f23]/90 px-4 backdrop-blur-md">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <img
              src="/premiere.png"
              alt="Adobe Premiere Pro"
              draggable={false}
              className="w-8 h-8 object-contain rounded-lg select-none"
            />
            <span className="truncate text-[13px] font-semibold tracking-tight">
              Adobe Premiere Pro
            </span>
          </div>

          {/* Native segmented workspace control */}
          <div className="hidden shrink-0 items-center gap-0.5 rounded-lg border border-white/10 bg-black/40 p-0.5 sm:flex">
            {WORKSPACES.map((workspace) => (
              <button
                key={workspace}
                type="button"
                onClick={() => setActiveWorkspace(workspace)}
                aria-pressed={activeWorkspace === workspace}
                className={`rounded-md px-3 py-1 text-[11px] font-medium transition-colors ${
                  activeWorkspace === workspace
                    ? "bg-white/10 text-white shadow-sm"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {workspace}
              </button>
            ))}
          </div>

          <div className="flex flex-1 justify-end">
            <button
              type="button"
              onClick={handleConnect}
              className="flex shrink-0 items-center gap-2 rounded-md border border-[#a855f7]/40 bg-[#9333ea] px-3 py-1.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-colors hover:bg-[#a855f7]"
            >
              <Mail size={15} />
              Connect
            </button>
          </div>
        </div>
      )}

      <div className="flex min-h-0 flex-1">
        {/* Vibrancy sidebar */}
        {!isMobile && (
          <aside className="flex w-60 shrink-0 flex-col border-r border-white/10 bg-[#18181b]/80 pt-3 backdrop-blur-xl">
            <nav className="space-y-0.5 px-2">
              {NAV_ITEMS.map(({ label, icon: Icon }) => {
                const isActive = activeNav === label
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveNav(label)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-[13px] transition-colors ${
                      isActive
                        ? "bg-[#9333ea]/20 font-medium text-[#d8b4fe]"
                        : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-[#d8b4fe]" : "text-white/50"}`} />
                    {label}
                  </button>
                )
              })}
            </nav>
          </aside>
        )}

        {/* Main canvas */}
        <div
          className={`min-h-0 flex-1 overflow-y-auto ${
            isMobile ? `px-6 ${IOS_APP_CONTENT_TOP} pb-6` : "p-8"
          }`}
        >
          {isMobile && (
            <div className={`fixed inset-x-6 ${IOS_APP_CHROME_TOP} z-50 flex items-center justify-between`}>
              {onBack ? <IOSBackButton onClick={onBack} /> : <span className="w-14 h-14" />}
              <IOSMailButton onClick={onMail} />
            </div>
          )}

          {/* Hero */}
          <div className={`flex items-center gap-4 ${isMobile ? "mb-6 mt-4" : "mb-8"}`}>
            <Image
              src="/premiere.png"
              alt="Premiere Pro"
              width={isMobile ? 56 : 64}
              height={isMobile ? 56 : 64}
            />

            <div className="min-w-0 flex-1">
              <h1 className={`font-bold ${isMobile ? "text-2xl" : "text-3xl"}`}>Premiere Pro</h1>
              <p className={MUTED}>Narrative • Long-Form • Explainer</p>
            </div>
          </div>

          {/* Check Out — YouTube showcase */}
          <div className="mt-10">
            {/* Long-form / Short-form sliding pill */}
            <div
              role="tablist"
              aria-label="Video length"
              className="relative mx-auto mb-6 flex w-full max-w-xs rounded-full border border-white/10 bg-black/40 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            >
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%_-_0.25rem)] rounded-full border border-[#a855f7]/40 bg-[#9333ea] shadow-[0_2px_12px_rgba(147,51,234,0.45)] transition-transform duration-300 ease-out ${
                  activeFormat === "short" ? "translate-x-full" : "translate-x-0"
                }`}
              />

              {VIDEO_FORMATS.map(({ value, label }) => {
                const isActive = activeFormat === value
                return (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="premiere-video-panel"
                    onClick={() => setActiveFormat(value)}
                    className={`relative z-10 flex-1 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      isActive ? "text-white" : "text-white/55 hover:text-white"
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            <div
              id="premiere-video-panel"
              role="tabpanel"
              className="space-y-8"
            >
              {visibleVideos.map((video) => {
                if (video.reel) {
                  return (
                    <InstagramReelCard
                      key={video.title}
                      reelId={video.reel.id}
                      username={video.reel.username}
                    />
                  )
                }

                return (
                  <div
                    key={video.title}
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d11] shadow-[0_15px_40px_rgba(0,0,0,0.45)] transition-colors hover:border-[#a855f7]/50"
                  >
                    {video.embed ? (
                      <iframe
                        className="block aspect-video w-full"
                        src={
                          autoplayMuted !== null && video.title === FIRST_EMBED_TITLE
                            ? withAutoplay(video.embed, autoplayMuted)
                            : video.embed
                        }
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    ) : (
                      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-black/40 px-6 text-center">
                        <Video className="h-8 w-8 text-[#a855f7]/70" />
                        <p className="text-xs text-white/40">
                          Paste your embed link into PREMIERE_VIDEOS
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}

              {visibleVideos.length === 0 && (
                <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 bg-[#0d0d11] text-center">
                  <Video className="h-8 w-8 text-[#a855f7]/70" />
                  <p className="text-xs text-white/40">No videos in this category yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Services */}
          <div className="mt-10">
            <h2 className="mb-5 text-xl font-semibold">Services</h2>

            <div className={`flex flex-wrap ${isMobile ? "gap-2" : "gap-3"}`}>
              {SERVICES.map((service) => (
                <div
                  key={service}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 ring-1 ring-inset ring-white/5"
                >
                  {service}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
