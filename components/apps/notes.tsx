"use client"

import type React from "react"

import type { AppWindow } from "@/types"
import { NoteHeader, PaperTexture, noteBodyClass, withHighlights } from "@/components/notes/note-charm"

interface NotesProps {
  isMobile?: boolean
  /** Lets the note open the Mail app window instead of a mailto redirect. */
  onOpenApp?: (app: AppWindow) => void
}

interface Note {
  id: number
  title: string
  content: string
}

const PORTFOLIO_NOTE: Note = {
    id: 1,
    title: "Portfolio",
    content: `Hi, I'm Mihir.

I bring your ideas to life and shape the BEST OF THE BEST version of your video.
You create the magic; I just have the tools to amplify your story.
Editing is the second step to perfection. First Step is you!
My fav things are right there on the home screen: Spotify, Wordle and a video to edit.

Contact

Arrange a call: +91 9306375558
Arrange a Zoom call to connect: pingmihir@outlook.com`,
}

const SCROLLBAR_CLASSES =
  "[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-track]:bg-transparent"

/** Matches emails and phone numbers so they render as actionable links. */
const LINK_PATTERN = /([\w.+-]+@[\w-]+\.[\w.-]+|\+?\d[\d\s-]{7,}\d)/g

/**
 * Renders a line, turning the email into a button that opens the Mail app
 * window (not a mailto redirect) and phone numbers into tel: links.
 */
function renderLine(line: string, onOpenMail?: () => void) {
  return line.split(LINK_PATTERN).map((part, index) => {
    if (index % 2 === 0) return part

    const isEmail = part.includes("@")

    if (isEmail) {
      return (
        <button
          key={index}
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onOpenMail?.()
          }}
          className="cursor-pointer text-[#0A84FF] underline underline-offset-2 hover:text-[#4da3ff]"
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

/** Turns the note's lightweight Markdown into real Apple Notes typography. */
function NoteBody({ content, onOpenMail }: { content: string; onOpenMail?: () => void }) {
  const lines = content.split("\n")
  const blocks: React.ReactNode[] = []
  let list: string[] = []
  let key = 0

  const flushList = () => {
    if (list.length === 0) return

    const items = list
    list = []

    blocks.push(
      <ul key={`list-${key++}`} className="mb-3 space-y-1.5">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-white/80"
          >
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C542]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>,
    )
  }

  lines.forEach((rawLine) => {
    const line = rawLine.trimEnd()

    if (!line.trim()) {
      flushList()
      // A blank line is one empty grid row, so text stays on the dots.
      blocks.push(<div key={`gap-${key++}`} aria-hidden="true" style={{ height: "var(--grid)" }} />)
      return
    }

    if (line.startsWith("### ")) {
      flushList()
      blocks.push(
        <h3
          key={`h3-${key++}`}
          className="mb-2 mt-4 text-sm font-semibold uppercase tracking-wider text-white/90"
        >
          {line.slice(4)}
        </h3>,
      )
      return
    }

    if (line.startsWith("## ")) {
      flushList()
      blocks.push(
        <h2
          key={`h2-${key++}`}
          className="mb-2 mt-6 flex items-center gap-2 text-lg font-semibold text-[#F5C542]"
        >
          {line.slice(3)}
        </h2>,
      )
      return
    }

    if (line.startsWith("# ")) {
      flushList()
      blocks.push(
        <h1 key={`h1-${key++}`} className="mb-1 text-2xl font-bold tracking-tight text-white">
          {line.slice(2)}
        </h1>,
      )
      return
    }

    if (line.startsWith("- ")) {
      list.push(line.slice(2))
      return
    }

    flushList()
    blocks.push(
      <p key={`p-${key++}`} className="text-[15px] text-white/85">
        {withHighlights(line, (text) => renderLine(text, onOpenMail))}
      </p>,
    )
  })

  flushList()

  return <>{blocks}</>
}

/** Notes opens straight to the Portfolio note: no list, search or editing. */
export default function Notes({ onOpenApp }: NotesProps) {
  const note = PORTFOLIO_NOTE

  return (
    <div className="relative h-full bg-[#18181b] text-white">
      <PaperTexture />
      <div className={`relative z-10 h-full overflow-y-auto px-10 py-8 ${SCROLLBAR_CLASSES}`}>
      <div className="mx-auto max-w-2xl">
        <NoteHeader title={note.title} titleClassName="text-3xl font-bold tracking-tight" />
        <div className={`${noteBodyClass} -mx-3 rounded-lg px-3`}>
        <NoteBody
          content={note.content}
          onOpenMail={() =>
            onOpenApp?.({
              id: "mail",
              title: "Mail",
              component: "Mail",
              position: { x: 0, y: 0 },
              size: { width: 850, height: 600 },
              innerHeight: typeof window !== "undefined" ? window.innerHeight : 600,
            })
          }
        />
        </div>
      </div>
      </div>
    </div>
  )
}
