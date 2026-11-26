"use client"

import type React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import { X, Minus, Folder, ArrowRightIcon as ArrowsMaximize } from "lucide-react"
import type { AppWindow } from "@/types"
import Notes from "@/components/apps/notes"
import Terminal from "@/components/apps/terminal"
import Spotify from "@/components/apps/spotify"
import Weather from "@/components/apps/weather"
import PremierePro from "@/components/apps/premierepro"
import AfterEffects from "@/components/apps/aftereffects"
import Photoshop from "@/components/apps/photoshop"
import Illustrator from "@/components/apps/illustrator"
import Videos from "@/components/apps/videos"
import Designs from "@/components/apps/designs"
import {
  clampPosition,
  clampSize,
  getBottomBound,
  getInitialGeometry,
  getTopBound,
  MIN_WINDOW_HEIGHT,
  MIN_WINDOW_WIDTH,
} from "@/lib/window-geometry"

const componentMap: Record<
  string,
  React.ComponentType<{
    isMobile?: boolean
    onClose?: () => void
    onMinimize?: () => void
    onMaximize?: () => void
    onOpenApp?: (app: AppWindow) => void
  }>
> = {
  Notes,
  Terminal,
  Spotify,
  Weather,
  PremierePro,
  AfterEffects,
  Photoshop,
  Illustrator,
  Videos,
  Designs,
}

interface WindowProps {
  window: AppWindow
  isActive: boolean
  /** Stacking order within the windows layer; higher renders on top. */
  zIndex: number
  onClose: () => void
  onFocus: () => void
  /** Lets an app launch another app window (e.g. Notes -> Mail). */
  onOpenApp?: (app: AppWindow) => void
}

export default function Window({
  window,
  isActive,
  zIndex,
  onClose,
  onFocus,
  onOpenApp,
}: WindowProps) {
  // Recompute geometry on mount so windows are centered in the *current*
  // viewport rather than trusting a position baked in by the caller.
  const [geometry] = useState(() => getInitialGeometry(window.cascadeIndex ?? 0))
  const [position, setPosition] = useState(geometry.position)
  const [size, setSize] = useState(geometry.size)

  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isMaximized, setIsMaximized] = useState(false)
  const [preMaximizeState, setPreMaximizeState] = useState({ position, size })
  const [isResizing, setIsResizing] = useState(false)
  const [resizeDirection, setResizeDirection] = useState<string | null>(null)
  const [resizeStartPos, setResizeStartPos] = useState({ x: 0, y: 0 })
  const [resizeStartSize, setResizeStartSize] = useState({ width: 0, height: 0 })

  const windowRef = useRef<HTMLDivElement>(null)

  const AppComponent = componentMap[window.component]

  // Keep windows inside the usable desktop when the viewport changes.
  useEffect(() => {
    const handleResize = () => {
      setSize((prevSize) => {
        const nextSize = clampSize(prevSize, position)
        setPosition((prevPos) => clampPosition(prevPos, nextSize))
        return nextSize
      })
    }

    globalThis.window.addEventListener("resize", handleResize)
    return () => globalThis.window.removeEventListener("resize", handleResize)
  }, [position])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        setPosition(
          clampPosition(
            {
              x: e.clientX - dragOffset.x,
              y: e.clientY - dragOffset.y,
            },
            size,
          ),
        )
      } else if (isResizing && resizeDirection) {
        e.preventDefault()
        const dx = e.clientX - resizeStartPos.x
        const dy = e.clientY - resizeStartPos.y

        let newWidth = resizeStartSize.width
        let newHeight = resizeStartSize.height
        let newX = position.x
        let newY = position.y

        if (resizeDirection.includes("e")) {
          newWidth = Math.max(MIN_WINDOW_WIDTH, resizeStartSize.width + dx)
        }
        if (resizeDirection.includes("s")) {
          newHeight = Math.max(MIN_WINDOW_HEIGHT, resizeStartSize.height + dy)
        }
        if (resizeDirection.includes("w")) {
          const proposedWidth = resizeStartSize.width - dx
          if (proposedWidth >= MIN_WINDOW_WIDTH) {
            newWidth = proposedWidth
            newX = position.x + dx
          }
        }
        if (resizeDirection.includes("n")) {
          const proposedHeight = resizeStartSize.height - dy
          if (proposedHeight >= MIN_WINDOW_HEIGHT) {
            newHeight = proposedHeight
            newY = position.y + dy
          }
        }

        setSize(clampSize({ width: newWidth, height: newHeight }, { x: newX, y: newY }))
        if (resizeDirection.includes("w") || resizeDirection.includes("n")) {
          setPosition(clampPosition({ x: newX, y: newY }, { width: newWidth, height: newHeight }))
        }
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setIsResizing(false)
      setResizeDirection(null)
    }

    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragOffset, isResizing, resizeDirection, resizeStartPos, resizeStartSize, position, size])

  // Dragging is bound to the title bar only, so the content area stays free
  // for scrolling and text selection.
  const handleTitleBarMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (isMaximized) return

      // Never start a drag from the traffic lights.
      if ((e.target as HTMLElement).closest(".window-controls")) {
        return
      }

      e.preventDefault()
      setIsDragging(true)
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      })

      onFocus()
    },
    [isMaximized, position.x, position.y, onFocus],
  )

  const handleResizeMouseDown = (e: React.MouseEvent, direction: string) => {
    e.preventDefault()
    e.stopPropagation()

    setIsResizing(true)
    setResizeDirection(direction)
    setResizeStartPos({
      x: e.clientX,
      y: e.clientY,
    })
    setResizeStartSize({
      width: size.width,
      height: size.height,
    })

    onFocus()
  }

  const toggleMaximize = () => {
    if (isMaximized) {
      setPosition(clampPosition(preMaximizeState.position, preMaximizeState.size))
      setSize(preMaximizeState.size)
    } else {
      setPreMaximizeState({ position, size })

      const vw = globalThis.window.innerWidth
      const top = getTopBound()
      const bottom = getBottomBound()

      setPosition({ x: 0, y: top })
      setSize({
        width: vw,
        height: Math.max(MIN_WINDOW_HEIGHT, bottom - top),
      })
    }

    setIsMaximized(!isMaximized)
  }

  // Make minimize do the same as close
  const handleMinimize = () => {
    onClose()
  }

  const titleBarClass = isActive ? "bg-gray-800" : "bg-gray-900"

  // The Weather app draws its own chrome over a full-bleed sky gradient, so the
  // standard title bar becomes a transparent drag strip with no duplicate
  // traffic lights or title text.
  const isWeather = window.component === "Weather"

  return (
    <div
      ref={windowRef}
      className={`pointer-events-auto absolute flex flex-col overflow-hidden rounded-lg transition-shadow ${
        isActive ? "shadow-2xl" : "shadow-lg"
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex,
      }}
      onClick={onFocus}
    >
      {/* Title bar - fixed height, never shrinks, the only drag handle */}
      <div
        className={`window-header flex h-8 items-center px-3 ${
          isWeather
            ? "absolute inset-x-0 top-0 z-10 shrink-0 bg-transparent"
            : `shrink-0 ${titleBarClass}`
        } ${isMaximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"}`}
        onMouseDown={handleTitleBarMouseDown}
      >
        {!isWeather && (
          <>
            <div className="window-controls flex items-center space-x-2 mr-4">
              <button
                className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center"
                onClick={onClose}
              >
                <X className="w-2 h-2 text-red-800 opacity-0 hover:opacity-100" />
              </button>
              <button
                className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 flex items-center justify-center"
                onClick={handleMinimize}
              >
                <Minus className="w-2 h-2 text-yellow-800 opacity-0 hover:opacity-100" />
              </button>
              <button
                className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center"
                onClick={toggleMaximize}
              >
                <ArrowsMaximize className="w-2 h-2 text-green-800 opacity-0 hover:opacity-100" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center truncate text-[12px] font-medium text-white/70">
              {window.component === "Terminal" ? (
                <span className="flex items-center gap-1.5">
                  <Folder className="h-3.5 w-3.5 shrink-0" />
                  mihir — ~/portfolio — -zsh — 80×24
                </span>
              ) : (
                <span className="truncate text-sm font-medium text-white">{window.title}</span>
              )}
            </div>

            <div className="w-16">{/* Spacer to balance the title */}</div>
          </>
        )}
      </div>

      {/* Window content - fills remaining height and scrolls internally */}
      <div
        className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden ${
          window.component === "Terminal" || isWeather ? "bg-transparent" : "bg-black"
        }`}
      >
        {AppComponent ? (
          <AppComponent
            onClose={onClose}
            onMinimize={handleMinimize}
            onMaximize={toggleMaximize}
            onOpenApp={onOpenApp}
          />
        ) : (
          <div className="p-4 text-white">Content not available</div>
        )}
      </div>

      {/* Resize handles */}
      {!isMaximized && (
        <>
          {/* Corner resize handles */}
          <div
            className="absolute top-0 left-0 w-4 h-4 cursor-nw-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "nw")}
          />
          <div
            className="absolute top-0 right-0 w-4 h-4 cursor-ne-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "ne")}
          />
          <div
            className="absolute bottom-0 left-0 w-4 h-4 cursor-sw-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "sw")}
          />
          <div
            className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "se")}
          />

          {/* Edge resize handles */}
          <div
            className="absolute top-0 left-4 right-4 h-2 cursor-n-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "n")}
          />
          <div
            className="absolute bottom-0 left-4 right-4 h-2 cursor-s-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "s")}
          />
          <div
            className="absolute left-0 top-4 bottom-4 w-2 cursor-w-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "w")}
          />
          <div
            className="absolute right-0 top-4 bottom-4 w-2 cursor-e-resize z-20"
            onMouseDown={(e) => handleResizeMouseDown(e, "e")}
          />
        </>
      )}
    </div>
  )
}
