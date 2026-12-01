"use client"

import { AnimatePresence, motion } from "framer-motion"

import { ChevronLeft } from "lucide-react"
import IOSMailButton from "@/components/ios/ios-mail-button"
import { NoteHeader, PaperTexture, noteBodyClass, withHighlights } from "@/components/notes/note-charm"
import { IOS_APP_CHROME_TOP, IOS_STATUS_BAR_ENABLED } from "@/lib/ios-chrome"

type Note = {
    id: string
    title: string
    /** Short MM/DD/YYYY label. Omitted for the seeded note so it tracks today. */
    date?: string
    month: string
    body: string
}

const NOTES: Note[] = [
    {
        id: "portfolio",
        title: "Portfolio",
        month: "Today",
        body: `Hi, I'm Mihir.

I bring your ideas to life and shape the BEST OF THE BEST version of your video.
You create the magic; I just have the tools to amplify your story.
Editing is the second step to perfection. First Step is you!
My fav things are right there on the home screen: Spotify, Wordle and a video to edit.

Contact

Arrange a call: +91 9306375558
Arrange a Zoom call to connect: pingmihir@outlook.com`,
    },
]

const LINK_PATTERN = /([\w.+-]+@[\w-]+\.[\w.-]+|\+?\d[\d\s-]{7,}\d)/g

function renderLine(line: string, onOpenMail?: () => void) {
    return line.split(LINK_PATTERN).map((part, index) => {
        if (index % 2 === 0) {
            return part
        }

        const isEmail = part.includes("@")

        // Email opens the in-app Mail sheet rather than handing off to the OS.
        if (isEmail) {
            return (
                <button
                    key={index}
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation()
                        onOpenMail?.()
                    }}
                    className="text-[#0A84FF] underline underline-offset-2"
                >
                    {part}
                </button>
            )
        }

        return (
            <a
                key={index}
                href={`tel:${part.replace(/[^\d+]/g, "")}`}
                className="text-[#0A84FF] underline underline-offset-2"
            >
                {part}
            </a>
        )
    })
}

interface IOSNotesProps {
    isMobile?: boolean
    onBack?: () => void
    /** Opens the in-app Mail sheet instead of a mailto redirect. */
    onOpenMail?: () => void
}

export default function IOSNotes({
    isMobile = true,
    onBack,
    onOpenMail,
}: IOSNotesProps) {
    // Notes has no list screen: it always shows the portfolio note.
    const selectedNote = NOTES[0]

    return (
        <div className="relative h-full bg-black text-white overflow-hidden">
            <PaperTexture />
            <div className={`absolute ${IOS_APP_CHROME_TOP} left-5 z-50`}>

                <button
                    onClick={() => onBack?.()}
                    aria-label="Back to home screen"
                    className="
flex
items-center
justify-center
w-14
h-14
rounded-full

bg-white/[0.08]

backdrop-blur-2xl

border
border-white/[0.08]

shadow-[0_6px_30px_rgba(0,0,0,.35),inset_0_1px_0_rgba(255,255,255,.08)]

active:scale-95
transition-all
duration-200
"
                >
                    <ChevronLeft
                        size={28}
                        strokeWidth={3}
                    />
                </button>

            </div>

            <div className={`absolute ${IOS_APP_CHROME_TOP} right-5 z-50 flex items-center gap-3`}>

                <IOSMailButton onClick={onOpenMail} />


            </div>
            <div
                className="
    pointer-events-none
    absolute
    inset-x-0
    top-0
    h-36
    z-40
    bg-gradient-to-b
    from-black
    via-black/90
    to-transparent
  "
            />
            <AnimatePresence initial={false}>
                    <motion.div
                        key="note"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 5000,
                            damping: 42,
                            mass: 0.9,
                        }}
                        className={`
    absolute
    inset-0
    overflow-y-auto
    px-6
    ${IOS_STATUS_BAR_ENABLED ? "pt-32" : "pt-24"}
    pb-24
`}
                    >

                        {/* Content */}

                        <div className="px-1 pb-28">

                            <NoteHeader
                                title={selectedNote.title}
                                size="sm"
                                titleClassName="text-[34px] font-bold"
                            />

                            <div
                                className={`${noteBodyClass} -mx-2 whitespace-pre-wrap rounded-lg px-2 text-[17px]`}
                                style={{ ["--grid" as string]: "30px" }}
                            >
                                {selectedNote.body
                                    .split("\n")
                                    .map((line, index, lines) => (
                                        <span key={index}>
                                            {withHighlights(line, (text) => renderLine(text, onOpenMail))}
                                            {index < lines.length - 1 ? "\n" : null}
                                        </span>
                                    ))}
                            </div>

                        </div>

                    </motion.div>

            </AnimatePresence>

        </div >
    )
}