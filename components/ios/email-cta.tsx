"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Copy, Check } from "lucide-react"
import { buildMailtoUrl, copyEmail } from "@/lib/mailto"
import { CONTACT_EMAIL } from "@/lib/site"

interface EmailCtaProps {
  /** Fires after a successful copy, for callers that want to react. */
  onCopied?: () => void
  className?: string
}

/**
 * The primary call to action: one full-width teal pill that is both the email
 * link and the copy control.
 *
 * Structure note: a <button> cannot live inside an <a>, so the pill is a plain
 * div holding two siblings — the mailto link (flex-1) and the copy button,
 * split by a hairline divider. The copy button only shows the checkmark right
 * after a successful copy, never by default.
 */
export default function EmailCta({ onCopied, className = "" }: EmailCtaProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const ok = await copyEmail()
    if (!ok) return
    setCopied(true)
    onCopied?.()
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div
      className={`
        flex
        w-full
        items-stretch
        overflow-hidden
        rounded-full
        bg-cyan-500
        shadow-[0_6px_20px_rgba(0,0,0,0.35)]
        transition-colors
        hover:bg-cyan-400
        ${className}
      `}
    >
      <a
        href={buildMailtoUrl()}
        aria-label={`Email ${CONTACT_EMAIL}`}
        className="
          flex
          min-w-0
          flex-1
          items-center
          justify-center
          gap-2
          py-2.5
          pl-4
          pr-3
          text-[13px]
          font-bold
          text-black
          outline-none
          focus-visible:outline-2
          focus-visible:outline-offset-[-3px]
          focus-visible:outline-black/50
        "
      >
        <Mail size={15} strokeWidth={2.5} className="shrink-0" />
        <span className="truncate">{CONTACT_EMAIL}</span>
      </a>

      {/* The copy half is part of the same capsule: no border of its own, only a
          1px inner hairline, and a slightly darker teal on hover/active. The
          click outline is suppressed (outline-none) so no ring appears on tap,
          but focus-visible keeps a ring for keyboard users. */}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied" : "Copy email address"}
        className="
          flex
          w-11
          shrink-0
          items-center
          justify-center
          border-l
          border-l-[rgba(0,0,0,0.18)]
          bg-black/[0.06]
          text-black/70
          outline-none
          transition-colors
          hover:bg-black/[0.14]
          hover:text-black
          active:bg-black/[0.20]
          focus-visible:outline-2
          focus-visible:outline-offset-[-3px]
          focus-visible:outline-black/50
        "
      >
        <motion.span
          key={copied ? "check" : "copy"}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 26 }}
          className="flex items-center justify-center"
        >
          {copied ? (
            <Check size={15} strokeWidth={3} />
          ) : (
            <Copy size={14} strokeWidth={2.5} />
          )}
        </motion.span>
      </button>
    </div>
  )
}
