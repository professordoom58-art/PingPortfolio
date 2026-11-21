"use client"

import { useEffect, useState } from "react"
import { Mail, Copy, Check, X, ExternalLink } from "lucide-react"
import {
  CONTACT_EMAIL,
  CONTACT_SUBJECT,
  buildGmailUrl,
  buildOutlookUrl,
  openMailto,
  copyEmail,
} from "@/lib/mailto"

interface ContactDialogProps {
  open: boolean
  onClose: () => void
  /** Optional subject override; defaults to Freelance Job Inquiry. */
  subject?: string
}

/**
 * Copyable contact dialog.
 *
 * Shown after any contact action so the visitor always ends up with the address
 * in hand, whether or not the mail handoff worked.
 */
export default function ContactDialog({ open, onClose, subject = CONTACT_SUBJECT }: ContactDialogProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [open, onClose])

  // Reset the "Copied" label each time the dialog reopens.
  useEffect(() => {
    if (open) setCopied(false)
  }, [open])

  if (!open) return null

  const handleCopy = async () => {
    const ok = await copyEmail()
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[2500] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Contact Mihir"
    >
      <div
        className="w-full max-w-[360px] animate-in fade-in zoom-in-95 rounded-[20px] border border-white/15 bg-[#1e1e24]/90 p-5 text-white shadow-[0_25px_70px_rgba(0,0,0,0.7),inset_0_1px_0.5px_rgba(255,255,255,0.2)] backdrop-blur-3xl duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700">
              <Mail className="h-4 w-4 text-white" />
            </span>
            <div>
              <h2 className="text-[15px] font-semibold leading-tight">Get in touch</h2>
              <p className="text-[11px] text-white/50">{subject}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Copyable address — the guaranteed-working path */}
        <div className="mb-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
          <span className="select-all truncate text-[13px] font-medium text-white/95">
            {CONTACT_EMAIL}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex shrink-0 items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-white/20"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-green-400" /> Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> Copy
              </>
            )}
          </button>
        </div>

        {/* Web compose — always works, no OS handler needed */}
        <div className="mb-3 grid grid-cols-2 gap-2">
          <a
            href={buildGmailUrl(subject)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2 py-2 text-[12px] font-medium text-white transition-colors hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Gmail
          </a>
          <a
            href={buildOutlookUrl(subject)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-2 py-2 text-[12px] font-medium text-white transition-colors hover:bg-white/20"
          >
            <ExternalLink className="h-3.5 w-3.5" /> Outlook
          </a>
        </div>

        <button
          type="button"
          onClick={() => openMailto(subject)}
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[12px] font-medium text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          Open default mail app
        </button>

        <p className="mt-3 text-center text-[10.5px] leading-relaxed text-white/35">
          If your device has no mail app set up, use Copy or the Gmail / Outlook links.
        </p>
      </div>
    </div>
  )
}
