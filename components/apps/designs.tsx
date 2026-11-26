"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import PortfolioAppShell, { type PortfolioAppProps } from "@/components/apps/portfolio-app-shell"
import { DESIGNS, type DesignItem } from "@/lib/portfolio-media"

export default function Designs(props: PortfolioAppProps) {
  const { isMobile = false } = props
  const [selected, setSelected] = useState<DesignItem | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [selected])

  return (
    <PortfolioAppShell
      {...props}
      icon="/designs-icon.webp"
      title="Designs"
    >
      <div className={isMobile ? "space-y-5" : "grid grid-cols-2 gap-5"}>
        {DESIGNS.map((item) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setSelected(item)}
            className="group block w-full overflow-hidden rounded-xl border border-white/10 bg-[#1f1f23] text-left shadow-[0_15px_40px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30"
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                isMobile ? "h-52" : "aspect-video"
              }`}
            />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className={`relative bg-black ${isMobile ? "w-[94vw] rounded-3xl p-4" : "w-full max-w-6xl rounded-2xl p-6"}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-xl transition-colors hover:bg-white/25"
            >
              <X size={15} className="text-white" strokeWidth={2.5} />
            </button>
            <img
              src={selected.src}
              alt={selected.title}
              className={`w-full object-contain ${isMobile ? "rounded-2xl" : "max-h-[70vh] rounded-xl"}`}
            />
          </div>
        </div>
      )}
    </PortfolioAppShell>
  )
}
