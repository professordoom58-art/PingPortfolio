"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
    AnimatePresence,
    motion,
    useScroll,
    useTransform,
} from "framer-motion"

import {
    ChevronLeft,
    Search,
    Share,
    Paperclip,
    PenLine,
    CheckCircle2,
    Ellipsis,
} from "lucide-react"
import IOSMailButton from "@/components/ios/ios-mail-button"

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

I bring your ideas to life and carry forward your vision of what your BEST OF THE BEST video looks like.
Work with me to to create the best content that we can output.
You create the magic and I just happen to have the tools to amplify your story.
Video editing is always the second step to perfection, First Step is you!

Contact

Arrange a call: +91 9306375558
Arrange a Zoom call to connect: pingmihir@outlook.com`,
    },
]

const LINK_PATTERN = /([\w.+-]+@[\w-]+\.[\w.-]+|\+?\d[\d\s-]{7,}\d)/g

/**
 * Today's date, read after mount: the clock can't run during SSR without
 * mismatching the client's, so the first paint is blank and settles right away.
 */
function useToday() {
    const [today, setToday] = useState("")

    useEffect(() => {
        setToday(
            new Date().toLocaleDateString("en-US", {
                month: "2-digit",
                day: "2-digit",
                year: "numeric",
            })
        )
    }, [])

    return today
}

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
    // Open straight into the portfolio note, not the one-note list.
    const [selectedNote, setSelectedNote] = useState<Note | null>(NOTES[0])

    const [search, setSearch] = useState("")
    const today = useToday()
    const scrollRef = useRef<HTMLDivElement>(null)

    const { scrollY } = useScroll({
        container: scrollRef,
    })
    const titleScale = useTransform(
        scrollY,
        [0, 90],
        [1, 0.74]
    )

    const titleY = useTransform(
        scrollY,
        [0, 90],
        [0, -55]
    )

    const titleOpacity = useTransform(
        scrollY,
        [0, 70],
        [1, 0]
    )

    const navOpacity = useTransform(
        scrollY,
        [40, 90],
        [0, 1]
    )
    const filteredNotes = useMemo(() => {
        if (!search.trim()) return NOTES

        const query = search.toLowerCase()

        return NOTES.filter((note) => {
            return (
                note.title.toLowerCase().includes(query) ||
                note.body.toLowerCase().includes(query)
            )
        })
    }, [search])

    const groupedNotes = useMemo(() => {
        const groups: Record<string, Note[]> = {}

        filteredNotes.forEach((note) => {
            if (!groups[note.month]) {
                groups[note.month] = []
            }

            groups[note.month].push(note)
        })

        return groups
    }, [filteredNotes])
    return (
        <div className="relative h-full bg-black text-white overflow-hidden">
            <div className="absolute top-14 left-5 z-50">

                <button
                    onClick={() => {
                        if (selectedNote) {
                            setSelectedNote(null)
                        } else {
                            onBack?.()
                        }
                    }}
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

            <div className="absolute top-14 right-5 z-50 flex items-center gap-3">

                <IOSMailButton onClick={onOpenMail} />

                <button
                    className="
            flex
            items-center
            justify-center
            w-14
            h-14
            rounded-full
            bg-[#1c1c1e]/90
            backdrop-blur-xl
            border
            border-white/10
            shadow-[inset_0_0_18px_rgba(255,255,255,.03)]
            active:scale-95
            transition
        "
                >
                    <Ellipsis
                        size={26}
                        strokeWidth={3}
                    />
                </button>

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


                {/* ===========================
             NOTES LIST
        ============================ */}

                {!selectedNote ? (

                    <motion.div
                        ref={scrollRef}
                        key="notes-list"
                        initial={{ x: -15, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -40, opacity: 0 }}
                        transition={{
                            duration: 0.22,
                            ease: [0.32, 0.72, 0, 1],
                        }}
                        className="absolute inset-0 overflow-y-auto pt-32 pb-24"
                    >

                        {/* Search */}
                        <div className="px-5 pb-3">
                            <h1 className="text-[30px] font-bold tracking-[-0.03em] text-white">
                                Notes
                            </h1>

                            <p className="mt-1 text-[13px] text-zinc-500">
                                {filteredNotes.length} Notes
                            </p>
                        </div>

                        {/* Notes */}

                        <div
                            className="
              flex-1
              overflow-y-auto
              px-5
              pb-24
            "
                        >

                            {Object.entries(groupedNotes).map(
                                ([month, monthNotes]) => (

                                    <div
                                        key={month}
                                        className="mb-8"
                                    >

                                        <h2
                                            className="
                      text-[18px]
                      font-semibold
                      text-zinc-500
                      mb-2
                    "
                                        >
                                            {month}
                                        </h2>

                                        <div
                                            className="
                      rounded-3xl
                      overflow-hidden
                      bg-[#1c1c1e]
                    "
                                        >

                                            {monthNotes.map(
                                                (note, index) => (

                                                    <motion.button
                                                        key={note.id}
                                                        whileTap={{ scale: 0.985 }}
                                                        onClick={() => setSelectedNote(note)}
                                                        className={`
                              w-full
                              px-5
                              py-3
                              text-left
                              active:bg-[#2c2c2e]
                              transition-colors
                              ${index !==
                                                                monthNotes.length - 1
                                                                ? "border-b border-white/10"
                                                                : ""
                                                            }
                            `}
                                                    >

                                                        <div
                                                            className="
                              text-[17px]
                              font-semibold
                              truncate
                            "
                                                        >
                                                            {note.title}
                                                        </div>

                                                        <div
                                                            className="
                              mt-0.5
                            
                              flex
                              gap-2
                              text-[15px]
                              text-zinc-500
                              overflow-hidden
                            "
                                                        >

                                                            <span className="shrink-0">
                                                                {note.date || today}
                                                            </span>

                                                            <span className="truncate">
                                                                {
                                                                    note.body
                                                                        .split("\n")
                                                                        .find(
                                                                            (line) =>
                                                                                line.trim()
                                                                        )
                                                                }
                                                            </span>

                                                        </div>

                                                    </motion.button>

                                                )
                                            )}

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    </motion.div>

                ) : (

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
                        className="
    absolute
    inset-0
    overflow-y-auto
    px-6
    pt-32
    pb-24
"
                    >

                        {/* Content */}

                        <div
                            className="
        px-6
        pb-28
    "
                        >

                            <p
                                className="
                text-center
                text-[13px]
                text-zinc-500
              "
                            >
                                {selectedNote.date}
                            </p>

                            <h1
                                className="
                text-[34px]
                font-bold
                mt-4
                mb-8
              "
                            >
                                {selectedNote.title}
                            </h1>

                            <div
                                className="
                whitespace-pre-wrap
                leading-8
                text-[17px]
              "
                            >
                                {selectedNote.body
                                    .split("\n")
                                    .map((line, index, lines) => (
                                        <span key={index}>
                                            {renderLine(line, onOpenMail)}
                                            {index < lines.length - 1 ? "\n" : null}
                                        </span>
                                    ))}
                            </div>

                        </div>

                    </motion.div>

                )}

            </AnimatePresence>

        </div >
    )
}