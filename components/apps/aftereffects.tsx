"use client"

import { useState } from "react"
import Image from "next/image"
import { openMailto } from "@/lib/mailto"
import {
  Home,
  Layers,
  LayoutTemplate,
  Mail,
  Wand2,
} from "lucide-react"
import IOSBackButton from "@/components/ios/ios-back-button"
import IOSMailButton from "@/components/ios/ios-mail-button"
import { IOS_APP_CHROME_TOP, IOS_APP_CONTENT_TOP } from "@/lib/ios-chrome"
import type { AppWindow } from "@/types"

interface AfterEffectsProps {
  isMobile?: boolean
  hideAdobeHeader?: boolean
  onBack?: () => void
  /** Opens the iOS "Get in touch" contact sheet (mobile header only). */
  onMail?: () => void
  /** Lets Connect launch the desktop Mail app (the contact sheet) on macOS. */
  onOpenApp?: (app: AppWindow) => void
}

const WORKSPACES = ["Composition", "Effects", "Graph", "Render"] as const

const NAV_ITEMS = [
  { label: "Home", icon: Home },
  { label: "Compositions", icon: Layers },
  { label: "Templates", icon: LayoutTemplate },
  { label: "Motion Graphics", icon: Wand2 },
] as const

const SERVICES = [
  "Motion Graphics",
  "Explainer Videos",
  "Kinetic Typography",
  "VFX & Compositing",
] as const

const MUTED = "text-zinc-400"

export default function AfterEffects({
  isMobile = false,
  hideAdobeHeader = false,
  onBack,
  onMail,
  onOpenApp,
}: AfterEffectsProps) {
  const [activeNav, setActiveNav] = useState<string>("Home")
  const [activeWorkspace, setActiveWorkspace] = useState<string>("Composition")

  const videos = [
    {
      title: "Apple Music UI",
      embed: "https://www.youtube.com/embed/xCuF4gisbJc?rel=0",
    },
    {
      title: "Newspaper Cutout - B roll",
      embed: "https://www.youtube.com/embed/VdNYaZsVRTg?rel=0",
    },
    {
      title: "Retro TV - News",
      embed: "https://www.youtube.com/embed/Rhef5voXc1I?rel=0",
    },
    {
      title: "Article on Blue Mat - B roll",
      embed: "https://www.youtube.com/embed/HlOH_RqeifU?rel=0",
    },
  ]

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
      className={`relative flex flex-col bg-[#141414] text-white ${
        isMobile ? "min-h-full" : "h-full"
      }`}
    >
      {/* Unified macOS toolbar (single header, no redundant app bar) */}
      {!hideAdobeHeader && (
        <div className="flex h-12 shrink-0 items-center gap-3 border-b border-white/10 bg-[#1f1f23]/90 px-4 backdrop-blur-md">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <img
              src="/aftereffects.png"
              alt="Adobe After Effects"
              draggable={false}
              className="w-8 h-8 object-contain rounded-lg select-none"
            />
            <span className="truncate text-[13px] font-semibold tracking-tight">
              Adobe After Effects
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
          <aside className="flex w-60 shrink-0 flex-col border-r border-white/10 bg-[#18181b]/80 backdrop-blur-xl">
            <nav className="space-y-0.5 p-3">
              {NAV_ITEMS.map(({ label, icon: Icon }) => {
                const isActive = activeNav === label
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveNav(label)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex w-full items-center gap-2.5 rounded-md border px-3 py-2 text-[13px] transition-colors ${
                      isActive
                        ? "border-[#9333ea]/30 bg-[#9333ea]/20 font-medium text-[#d8b4fe]"
                        : "border-transparent text-white/70 hover:bg-white/5 hover:text-white"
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
              src="/aftereffects.png"
              alt="After Effects"
              width={isMobile ? 56 : 64}
              height={isMobile ? 56 : 64}
              className="shrink-0"
            />

            <div className="min-w-0">
              <h1 className={isMobile ? "text-2xl font-bold" : "text-3xl font-bold"}>
                After Effects
              </h1>

              <p className={MUTED}>Motion Design</p>
            </div>
          </div>

          {/* Check Out — YouTube showcase */}
          <div className="space-y-8">
            {videos.map((video) => (
              <div
                key={video.title}
                className="overflow-hidden rounded-xl border border-white/10 bg-[#0d0d11] shadow-[0_15px_40px_rgba(0,0,0,0.45)]"
              >
                <iframe
                  className="block w-full aspect-video"
                  src={video.embed}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ))}
          </div>

          {/* Services */}
          <div className="mt-12">
            <h2 className="mb-5 text-2xl font-semibold">Services</h2>

            <div className="flex flex-wrap gap-3">
              {SERVICES.map((skill) => (
                <div
                  key={skill}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 ring-1 ring-inset ring-white/5"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
