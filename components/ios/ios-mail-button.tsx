"use client"

import { Mail } from "lucide-react"
import { Caveat } from "next/font/google"

// Same hand-drawn annotation font as the macOS idle hints (components/idle-hints-overlay.tsx).
const handwritten = Caveat({ subsets: ["latin"], weight: ["400", "600"], display: "swap" })

interface IOSMailButtonProps {
    onClick?: () => void
}

/**
 * Frosted-glass mail button that sits opposite the iOS back button and opens
 * the copyable "Get in touch" contact sheet. The calligraphy "Contact me"
 * label is part of the tappable button, so taps near the label still work.
 */
export default function IOSMailButton({
    onClick,
}: IOSMailButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Contact via Mail"
            className="group flex items-center gap-2 select-none"
        >
            {/* Hidden only on very narrow screens (<=359px) so it never clips. */}
            <span
                aria-hidden="true"
                className={`${handwritten.className} hidden min-[360px]:inline-block -rotate-2 whitespace-nowrap text-sm sm:text-base leading-none text-white/75 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] pointer-events-none`}
            >
                Contact me
            </span>

            <span
                className="
                flex
                items-center
                justify-center
                w-14
                h-14
                rounded-full
                bg-white/[0.12]
                hover:bg-white/[0.18]
                active:scale-95
                backdrop-blur-xl
                border
                border-white/[0.18]
                shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_12px_rgba(0,0,0,0.25)]
                transition-all
            "
            >
                <Mail className="w-[18px] h-[18px] text-white/90" />
            </span>
        </button>
    )
}
