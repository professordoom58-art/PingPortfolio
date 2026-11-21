"use client"

import { useState } from "react"
import { Mail, Copy, Check, ExternalLink } from "lucide-react"
import {
  CONTACT_EMAIL,
  CONTACT_SUBJECT,
  buildGmailUrl,
  buildOutlookUrl,
  openMailto,
  copyEmail,
} from "@/lib/mailto"

interface MailProps {
  isMobile?: boolean
}

export default function MailApp({}: MailProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const ok = await copyEmail()
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-gray-900 p-6 text-white">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg">
          <Mail className="h-8 w-8 text-white" />
        </div>

        <h2 className="mb-1 text-xl font-semibold">Mail</h2>
        <p className="mb-6 text-sm text-white/60">{CONTACT_SUBJECT}</p>

        {/* Copyable address — always works */}
        <div className="mb-4 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
          <span className="select-all truncate text-sm font-medium text-white/90">{CONTACT_EMAIL}</span>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy email address"
            className="flex shrink-0 items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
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

        {/* Web compose — no OS mail handler required */}
        <div className="mb-3 grid grid-cols-2 gap-2">
          <a
            href={buildGmailUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#007AFF] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0071e3]"
          >
            <ExternalLink className="h-4 w-4" /> Gmail
          </a>
          <a
            href={buildOutlookUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20"
          >
            <ExternalLink className="h-4 w-4" /> Outlook
          </a>
        </div>

        <button
          type="button"
          onClick={() => openMailto()}
          className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          Open default mail app
        </button>

        <p className="mt-4 text-xs leading-relaxed text-white/40">
          A browser cannot compose mail on its own. If no mail app is set up on this
          device, use Copy or one of the web links above.
        </p>
      </div>
    </div>
  )
}
