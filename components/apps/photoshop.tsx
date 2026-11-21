"use client"

import Image from "next/image"
import { useState } from "react"
import { openMailto } from "@/lib/mailto"
import {
  Clock,
  Home,
  ImageIcon,
  LayoutTemplate,
  Mail,
} from "lucide-react"
import IOSBackButton from "@/components/ios/ios-back-button"
import IOSMailButton from "@/components/ios/ios-mail-button"
import type { AppWindow } from "@/types"

interface PhotoshopProps {
  isMobile?: boolean
  hideAdobeHeader?: boolean
  onBack?: () => void
  /** Opens the iOS "Get in touch" contact sheet (mobile header only). */
  onMail?: () => void
  /** Lets Connect launch the desktop Mail app (the contact sheet) on macOS. */
  onOpenApp?: (app: AppWindow) => void
}

const WORKSPACES = ["Essentials", "Retouching", "Motion", "3D"] as const

const NAV_ITEMS = [
  { label: "Home", icon: Home },
  { label: "Recent Files", icon: Clock },
  { label: "Assets", icon: ImageIcon },
  { label: "Templates", icon: LayoutTemplate },
] as const

const SERVICES = [
  "YouTube Thumbnails",
  "Instagram Carousels",
  "Photo Manipulation",
  "Channel Branding",
] as const

const PROJECTS = [
  { id: "ps-1", title: "Neon Portrait Retouch", category: "Retouching", media: "/ps1.gif" },
  { id: "ps-2", title: "Cyberpunk Brand Identity", category: "Compositing", media: "/ps2.gif" },
  { id: "ps-3", title: "Fashion Editorial", category: "Photography", media: "/ps3.gif" },
  { id: "ps-4", title: "Social Campaign Series", category: "UI Mockups", media: "/ps4.gif" },
] as const

const MUTED = "text-zinc-400"

export default function Photoshop({
  isMobile = false,
  hideAdobeHeader = false,
  onBack,
  onMail,
  onOpenApp,
}: PhotoshopProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [activeNav, setActiveNav] = useState<string>("Home")
  const [activeWorkspace, setActiveWorkspace] = useState<string>("Essentials")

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
              src="/photoshop.png"
              alt="Adobe Photoshop"
              draggable={false}
              className="w-8 h-8 object-contain rounded-lg select-none"
            />
            <span className="truncate text-[13px] font-semibold tracking-tight">
              Adobe Photoshop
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
              className="flex shrink-0 items-center gap-2 rounded-md border border-[#31a8ff]/40 bg-gradient-to-b from-[#0ea5e9] to-[#0369a1] px-3 py-1.5 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-colors hover:from-[#38bdf8] hover:to-[#0284c7]"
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
                        ? "border-[#31a8ff]/30 bg-[#31a8ff]/15 font-medium text-[#7dd3fc]"
                        : "border-transparent text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? "text-[#7dd3fc]" : "text-white/50"}`} />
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
            isMobile ? "px-6 pt-28 pb-6" : "p-8"
          }`}
        >
          {isMobile && (
            <div className="fixed inset-x-6 top-14 z-50 flex items-center justify-between">
              {onBack ? <IOSBackButton onClick={onBack} /> : <span className="w-14 h-14" />}
              <IOSMailButton onClick={onMail} />
            </div>
          )}

          {/* Hero */}
          <div className={`flex items-center gap-4 ${isMobile ? "mb-6 mt-4" : "mb-8"}`}>
            <Image
              src="/photoshop.png"
              alt="Photoshop"
              width={isMobile ? 56 : 64}
              height={isMobile ? 56 : 64}
              className="shrink-0"
            />

            <div className="min-w-0">
              <h1 className={isMobile ? "text-2xl font-bold" : "text-3xl font-bold"}>
                Photoshop
              </h1>
              <p className={MUTED}>Assets • Thumbnails • Compositing</p>
            </div>
          </div>

          {/* Check Out — gallery */}
          <div>
            <div className={isMobile ? "space-y-5" : "grid grid-cols-2 gap-5"}>
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedImage(project.media)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#1f1f23] shadow-[0_15px_40px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#31a8ff]/50"
                >
                  <img
                    src={project.media}
                    alt={project.title}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      isMobile ? "h-52" : "aspect-video"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="mt-10">
            <h2 className="mb-4 text-xl font-semibold">Services</h2>

            <div className="flex flex-wrap gap-3">
              {SERVICES.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 ring-1 ring-inset ring-white/5"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Image Preview */}
          {selectedImage && (
            <div
              className={`fixed inset-0 z-[9999] flex bg-black/70 backdrop-blur-md ${
                isMobile ? "items-center justify-center p-4" : "items-center justify-center"
              }`}
              onClick={() => setSelectedImage(null)}
            >
              <div
                className={`relative bg-black ${
                  isMobile
                    ? "w-[94vw] max-w-md rounded-3xl p-4"
                    : "w-full max-w-6xl rounded-2xl p-6"
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {!isMobile && (
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 transition-colors hover:bg-red-600"
                  >
                    ×
                  </button>
                )}

                <img
                  src={selectedImage}
                  alt="Preview"
                  className={`w-full object-contain ${
                    isMobile ? "rounded-2xl" : "max-h-[70vh] rounded-xl"
                  }`}
                />

                {!isMobile && (
                  <div className="mt-5 text-center">
                    <p className="text-zinc-400">Created using Adobe Photoshop</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
