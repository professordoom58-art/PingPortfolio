"use client"

import { useEffect, useState } from "react"
import { AppleIcon } from "@/components/icons"

interface BootScreenProps {
  /** Total time for the progress bar to fill, in milliseconds. */
  duration?: number
}

export default function BootScreen({ duration = 3000 }: BootScreenProps) {
  const [progress, setProgress] = useState(0)

  // Fill the bar over `duration` rather than a fixed step count, so a short
  // boot (mobile) still animates smoothly instead of jumping.
  useEffect(() => {
    const steps = 10
    const stepMs = Math.max(20, duration / steps)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return Math.min(100, prev + 100 / steps)
      })
    }, stepMs)

    return () => clearInterval(interval)
  }, [duration])

  return (
    <div className="h-screen w-screen bg-black flex flex-col items-center justify-center">
      <AppleIcon className="w-20 h-20 text-white mb-8" />
      <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full ease-out"
          style={{
            width: `${progress}%`,
            transitionProperty: "width",
            transitionDuration: `${Math.max(60, duration / 10)}ms`,
            transitionTimingFunction: "ease-out",
          }}
        />
      </div>
    </div>
  )
}
