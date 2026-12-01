"use client"

import { useEffect, useRef, useState } from "react"
import ContactDialog from "@/components/contact-dialog"
import Image from "next/image"
import IOSStatusBar from "./ios-statusbar"
import { IOS_STATUS_BAR_ENABLED } from "@/lib/ios-chrome"
import IOSDock from "./ios-dock"
import IOSIcon from "./ios-icon"
import IOSApp from "./ios-app"
import PremierePro from "@/components/apps/premierepro"
import Videos from "@/components/apps/videos"
import Designs from "@/components/apps/designs"
import AfterEffects from "@/components/apps/aftereffects"
import Photoshop from "@/components/apps/photoshop"
import Illustrator from "@/components/apps/illustrator"
import IOSSafari from "@/components/ios/ios-safari"
import { LayoutGroup } from "framer-motion"
import IOSNotes from "./ios-notes"
import Wordle from "./wordle"
import Spotify from "@/components/apps/spotify"
import { MusicProvider } from "@/components/music-provider"
import { IOSProfileWidget } from "./ios-profile-widget";
import { AUTO_OPEN_DELAY_MS, consumeAutoOpen, isAutoOpenConsumed } from "@/lib/auto-open"

export default function IOSHome() {
  const [activeApp, setActiveApp] = useState<string | null>(null)
  const [showContact, setShowContact] = useState(false)

  // Auto-open Premiere Pro after a few seconds, unless the visitor has
  // already opened an app or the Mail sheet themselves.
  const hasAutoOpenedRef = useRef(false)
  const autoOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (activeApp !== null || showContact) {
      hasAutoOpenedRef.current = true
      consumeAutoOpen()
      if (autoOpenTimerRef.current) {
        clearTimeout(autoOpenTimerRef.current)
        autoOpenTimerRef.current = null
      }
    }
  }, [activeApp, showContact])

  useEffect(() => {
    if (hasAutoOpenedRef.current || isAutoOpenConsumed()) return

    autoOpenTimerRef.current = setTimeout(() => {
      autoOpenTimerRef.current = null
      if (hasAutoOpenedRef.current || isAutoOpenConsumed()) return
      hasAutoOpenedRef.current = true
      consumeAutoOpen()
      setActiveApp("videos")
    }, AUTO_OPEN_DELAY_MS)

    return () => {
      if (autoOpenTimerRef.current) {
        clearTimeout(autoOpenTimerRef.current)
        autoOpenTimerRef.current = null
      }
    }
  }, [])

  // Subtle drop shadow so the media app tiles sit off the wallpaper.
  const APP_ICON_SHADOW = "shadow-[0_10px_22px_rgba(0,0,0,0.35)]"

  const apps = [
    { id: "videos", name: "Videos", icon: "/videos-camera-icon.webp", scale: 0.94, shadow: APP_ICON_SHADOW },
    // Both fur icons read slightly large at full size; 0.94 matches the dock icons.
    { id: "designs", name: "Designs", icon: "/designs-icon.webp", scale: 0.94, shadow: APP_ICON_SHADOW },
    // spotify.png covers ~80% of its canvas; 1.07 makes its visible tile match the fur icons.
    { id: "spotify", name: "Spotify", icon: "/spotify.png", scale: 1.07 },
  ]

  // Adobe apps are hidden for now (their screens below still work). To bring
  // them back, add these to `apps` above.
  const hiddenAdobeApps = [
    {
      id: "premiere",
      name: "Premiere",
      icon: "/premiere.png",
    },
    {
      id: "aftereffects",
      name: "After Effects",
      icon: "/aftereffects.png",
    },
    {
      id: "photoshop",
      name: "Photoshop",
      icon: "/photoshop.png",
    },
    {
      id: "illustrator",
      name: "Illustrator",
      icon: "/illustrator.png",
    },
  ]


  return (
    <MusicProvider>
    <LayoutGroup>
      <div
        className="relative h-full w-full overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/bg1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <IOSStatusBar />

   

        <div className={`px-8 ${IOS_STATUS_BAR_ENABLED ? "pt-24" : "pt-12"}`}>
          <div className="-mt-4 mb-4">
            <IOSProfileWidget
              onOpenNotes={() => setActiveApp("notes")}
              onOpenMail={() => setShowContact(true)}
            />
          </div>
          <div className="grid grid-cols-2 gap-y-7 gap-x-6">

            {apps.map((app) => (
              <IOSIcon
                layoutId={app.id}
                key={app.id}
                icon={app.icon}
                title={app.name}
                scale={"scale" in app ? app.scale : undefined}
                shadowClassName={"shadow" in app ? app.shadow : undefined}
                onClick={() => setActiveApp(app.id)}
              />
            ))}

          </div>

        </div>

        <IOSDock
          onSafariClick={() => setActiveApp("safari")}
          onMailClick={() => setShowContact(true)}
          onNotesClick={() => setActiveApp("notes")}
          onWordleClick={() => setActiveApp("wordle")}
        />

        {/* Copyable contact dialog - shown after tapping Mail */}
        <ContactDialog open={showContact} onClose={() => setShowContact(false)} />
        {activeApp === "videos" && (
          <IOSApp layoutId="videos" title="" showAppChrome={false} onBack={() => setActiveApp(null)}>
            <Videos isMobile onBack={() => setActiveApp(null)} onMail={() => setShowContact(true)} />
          </IOSApp>
        )}

        {activeApp === "spotify" && (
          <IOSApp layoutId="spotify" title="" showAppChrome={false} onBack={() => setActiveApp(null)}>
            <Spotify isMobile onBack={() => setActiveApp(null)} onMail={() => setShowContact(true)} />
          </IOSApp>
        )}

        {activeApp === "designs" && (
          <IOSApp layoutId="designs" title="" showAppChrome={false} onBack={() => setActiveApp(null)}>
            <Designs isMobile onBack={() => setActiveApp(null)} onMail={() => setShowContact(true)} />
          </IOSApp>
        )}

        {activeApp === "premiere" && (
          <IOSApp
            layoutId="premiere"
            title=""
            showAppChrome={false}
            backgroundClassName="bg-black"
            onBack={() => setActiveApp(null)}
          >
            <PremierePro
              isMobile
              hideAdobeHeader
              onBack={() => setActiveApp(null)}
              onMail={() => setShowContact(true)}
            />
          </IOSApp>
        )}

        {activeApp === "safari" && (
          <IOSApp
            layoutId="safari"
            title=""
            showAppChrome={false}
            onBack={() => setActiveApp(null)}
          >
            <IOSSafari
              onBack={() => setActiveApp(null)}
              onMail={() => setShowContact(true)}
            />
          </IOSApp>
        )}

        {activeApp === "illustrator" && (
          <IOSApp
            layoutId="illustrator"
            title=""
            showAppChrome={false}
            backgroundClassName="bg-black"
            onBack={() => setActiveApp(null)}
          >
            <Illustrator
              isMobile
              hideAdobeHeader
              onBack={() => setActiveApp(null)}
              onMail={() => setShowContact(true)}
            />


          </IOSApp>
        )}
        {activeApp === "aftereffects" && (
          <IOSApp
            layoutId="aftereffects"
            title=""
            showAppChrome={false}
            backgroundClassName="bg-black"
            onBack={() => setActiveApp(null)}
          >
            <AfterEffects
              isMobile
              hideAdobeHeader
              onBack={() => setActiveApp(null)}
              onMail={() => setShowContact(true)}
            />
          </IOSApp>
        )}
        {activeApp === "photoshop" && (
          <IOSApp
            layoutId="photoshop"
            title=""
            showAppChrome={false}
            backgroundClassName="bg-black"
            onBack={() => setActiveApp(null)}
          >
            <Photoshop
              isMobile
              hideAdobeHeader
              onBack={() => setActiveApp(null)}
              onMail={() => setShowContact(true)}
            />
          </IOSApp>
        )}
        {activeApp === "notes" && (
          <IOSApp
            layoutId="notes"
            title=""
            showAppChrome={false}
            onBack={() => setActiveApp(null)}
          >
            <IOSNotes
              isMobile
              onBack={() => setActiveApp(null)}
              onOpenMail={() => setShowContact(true)}
            />
          </IOSApp>
        )}
        {activeApp === "wordle" && (
          <IOSApp
            layoutId="wordle"
            title=""
            showAppChrome={false}
            onBack={() => setActiveApp(null)}
          >
            <Wordle onBack={() => setActiveApp(null)} />
          </IOSApp>
        )}
      </div>
    </LayoutGroup>
    </MusicProvider>
  )
}
