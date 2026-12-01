"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { buildMailtoUrl } from "@/lib/mailto";
import EmailCta from "@/components/ios/email-cta";
import {
  Instagram,
  Youtube,
  Mail,
} from "lucide-react";

const SOCIALS = [
  {
    icon: Instagram,
    /** Full brand lockup from public/instagram.png, used uncropped. */
    image: "/instagram.png",
    /**
     * Rendered canvas height for the pill, in px. The lockups are 1890x525
     * (3.6:1) but their INK does not fill that canvas equally:
     *   instagram.png ink is 79.6% of canvas height (aspect 4.10)
     *   youtube.png   ink is 73.5% of canvas height (aspect 4.58)
     * At a shared pill width the ink rendered 29px (Instagram) vs 26px
     * (YouTube) — YouTube was shorter but wider and bolder, so it read heavier.
     * These heights are chosen so both inks land at the same optical height
     * (~20px) with matching breathing room: 20 / 0.796 = 25.1, 20 / 0.735 = 27.2.
     *
     * Tuned by request: Instagram +2px, YouTube -2px, so Instagram now reads
     * slightly larger than YouTube rather than dead level. Then Instagram +1px
     * more on top of that.
     */
    imageHeight: 28,
    href: "https://www.instagram.com/cactuxbeer/",
    label: "Instagram",
  },
  {
    icon: Youtube,
    /** Full brand lockup from public/youtube.png, used uncropped. */
    image: "/youtube.png",
    imageHeight: 25,
    href: "https://www.youtube.com/@cactuxbeer",
    label: "YouTube",
  },
  {
    icon: Mail,
    href: buildMailtoUrl(),
    label: "Mail",
  },
];

interface IOSProfileWidgetProps {
  desktop?: boolean;
  /** Opens the "Get in touch" Mail sheet instead of a mailto link (which does nothing without a mail app). */
  onOpenMail?: () => void;
  /** Opens the Portfolio note in the Notes app when the name is tapped. */
  onOpenNotes?: () => void;
}

export function IOSProfileWidget({
  desktop = false,
  onOpenNotes,
}: IOSProfileWidgetProps) {
  /* ---------- Shared pieces ---------- */

  const avatar = (
    <div
      className={`relative shrink-0 overflow-hidden rounded-[22px]
    ${desktop ? "h-24 w-24" : "h-24 w-24"}`}
    >
      <Image
        src="/avatar.png"
        alt="Mihir Suthar"
        fill
        priority
        className="object-cover"
      />
    </div>
  );

  const heading = (
    <>
      <p
        className={`
    font-semibold
    uppercase
    tracking-[0.18em]
    text-cyan-400
    ${desktop ? "text-[10px]" : "text-[11px]"}
  `}
      >
        Portfolio
      </p>

      <h2
        className={`
    mt-2
    font-bold
    tracking-[-0.04em]
    leading-none
    text-white
    ${desktop ? "text-[24px]" : "text-[22px]"}
  `}
      >
        {onOpenNotes ? (
          <button
            type="button"
            onClick={onOpenNotes}
            aria-label="Open Mihir Suthar's portfolio note"
            className="text-left transition-opacity hover:opacity-80 active:opacity-60"
          >
            Mihir Suthar
          </button>
        ) : (
          "Mihir Suthar"
        )}
      </h2>

      <p
        className={`
    mt-2.5
    font-medium
    leading-snug
    text-white
    drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]
    ${desktop ? "text-[12px]" : "text-[13px]"}
  `}
      >
        I edit retention-focused videos for gaming and tech creators.
      </p>
    </>
  );

  /*
   * One social row for both surfaces: Instagram + YouTube as equal glass pills.
   * Mail is deliberately absent — the teal email pill above already covers
   * contact, so a third mail button was redundant.
   *
   * Uses the FULL brand lockups from public/instagram.png and public/youtube.png
   * uncropped, wordmark included. Both source canvases are 3.6:1, but their ink
   * fills that canvas differently, so each lockup gets its own rendered height
   * (imageHeight) tuned to put both inks at the same optical height. Width is
   * auto with object-contain, and the pill height stays fixed so both capsules
   * remain identical.
   */
  const socialRow = (
    <div className="grid w-full grid-cols-2 gap-2.5">
      {SOCIALS.filter(({ label }) => label !== "Mail").map(
        ({ icon: Icon, image, imageHeight, href, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            whileTap={{ scale: 0.94 }}
            whileHover={{ scale: 1.03 }}
            className="
    flex
    h-11
    w-full
    items-center
    justify-center
    overflow-hidden
    rounded-full
    border
    border-white/10
    bg-white/[0.06]
    px-3
    shadow-[inset_0_1px_0_rgba(255,255,255,.04)]
  "
          >
            {image ? (
              <Image
                src={image}
                alt=""
                width={1890}
                height={525}
                draggable={false}
                className="w-auto max-w-full select-none object-contain"
                style={{ height: `${imageHeight}px` }}
              />
            ) : (
              <Icon size={18} strokeWidth={1.8} className="text-white/90" />
            )}
          </motion.a>
        ),
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 36,
        mass: 0.9,
      }}
      className={`
relative
overflow-hidden
rounded-[32px]
border
border-white/30
bg-white/[0.08]
backdrop-blur-[15px]
supports-[backdrop-filter]:bg-black/[0.01]
shadow-[0_8px_30px_rgba(0,0,0,.18)]

${desktop
          ? "w-[430px] min-h-[215px] p-5"
          : "w-full p-4"
        }
`}
    >
      {/* Glass lighting */}
      <div className="pointer-events-none absolute inset-0">
        {/* Top to bottom tint */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.14] via-white/[0.05] to-black/[0.10]" />

        {/* Soft highlight */}
        <div className="absolute -top-8 -left-8 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

        {/* Bottom shade */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/15 to-transparent" />

        {/* Glossy top edge */}
        <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
      </div>

      {/*
       * One layout for both surfaces. The desktop card is just a wider, slightly
       * roomier version of the mobile one — same header row, same full-width
       * teal email pill, same 2-column social row. Only the card width, padding
       * and the photo/text scale differ, so the two can never drift apart.
       */}
      <div className={`relative flex flex-col ${desktop ? "gap-3" : "gap-2.5"}`}>
        {/* Header row — photo left, text right. items-center keeps the two
            columns visually balanced with no dead space under the photo. */}
        <div className={`flex items-center ${desktop ? "gap-4" : "gap-3.5"}`}>
          {avatar}
          <div className="flex min-w-0 flex-1 flex-col">{heading}</div>
        </div>

        {/* Email + copy live inside the teal pill. */}
        <EmailCta />

        {socialRow}
      </div>
    </motion.div >
  );
}
