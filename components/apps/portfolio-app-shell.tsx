"use client"

import type React from "react"
import Image from "next/image"
import { Mail } from "lucide-react"
import { openMailto } from "@/lib/mailto"
import IOSBackButton from "@/components/ios/ios-back-button"
import IOSMailButton from "@/components/ios/ios-mail-button"
import { IOS_APP_CHROME_TOP, IOS_APP_CONTENT_TOP } from "@/lib/ios-chrome"
import type { AppWindow } from "@/types"

export interface PortfolioAppProps {
  isMobile?: boolean
  onBack?: () => void
  /** Opens the iOS "Get in touch" contact sheet (mobile only). */
  onMail?: () => void
  /** Lets "Hire me" open the desktop Mail app (the contact sheet) on macOS. */
  onOpenApp?: (app: AppWindow) => void
}

interface PortfolioAppShellProps extends PortfolioAppProps {
  icon: string
  title: string
  subtitle?: string
  children: React.ReactNode
}

/**
 * Shared layout for the plain-language portfolio apps (Videos, Designs):
 * a clear heading that says what's inside, a "Hire me" button, then content.
 */
export default function PortfolioAppShell({
  isMobile = false,
  onBack,
  onMail,
  onOpenApp,
  icon,
  title,
  subtitle,
  children,
}: PortfolioAppShellProps) {
  const handleContact = () => {
    if (onMail) return onMail()
    if (onOpenApp) {
      return onOpenApp({
        id: "mail",
        title: "Mail",
        component: "Mail",
        position: { x: 0, y: 0 },
        size: { width: 850, height: 600 },
        innerHeight: typeof window !== "undefined" ? window.innerHeight : 600,
      })
    }
    openMailto()
  }

  return (
    <div className={`flex flex-col bg-[#111114] text-white ${isMobile ? "min-h-full" : "h-full"}`}>
      <div
        className={`min-h-0 flex-1 overflow-y-auto ${
          isMobile ? `px-6 ${IOS_APP_CONTENT_TOP} pb-10` : "p-8"
        }`}
      >
        {isMobile && (
          <div className={`fixed inset-x-6 ${IOS_APP_CHROME_TOP} z-50 flex items-center justify-between`}>
            {onBack ? <IOSBackButton onClick={onBack} /> : <span className="h-14 w-14" />}
            <IOSMailButton onClick={onMail} />
          </div>
        )}

        <div className={`flex items-center gap-4 ${isMobile ? "mb-6 mt-4" : "mb-8"}`}>
          <Image
            src={icon}
            alt=""
            width={isMobile ? 56 : 64}
            height={isMobile ? 56 : 64}
            className="shrink-0 rounded-[22%]"
          />
          <div className="min-w-0 flex-1">
            <h1 className={`font-bold ${isMobile ? "text-2xl" : "text-3xl"}`}>{title}</h1>
            {subtitle && <p className="text-sm text-zinc-400">{subtitle}</p>}
          </div>
          {!isMobile && (
            <button
              type="button"
              onClick={handleContact}
              className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition-colors hover:bg-white/20"
            >
              <Mail size={15} />
              Hire me
            </button>
          )}
        </div>

        {children}
      </div>
    </div>
  )
}
