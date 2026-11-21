"use client"

import { useState } from "react"
import ContactDialog from "@/components/contact-dialog"
import Image from "next/image"
import IOSStatusBar from "./ios-statusbar"
import IOSDock from "./ios-dock"
import IOSIcon from "./ios-icon"
import IOSApp from "./ios-app"
import PremierePro from "@/components/apps/premierepro"
import AfterEffects from "@/components/apps/aftereffects"
import Photoshop from "@/components/apps/photoshop"
import Illustrator from "@/components/apps/illustrator"
import IOSSafari from "@/components/ios/ios-safari"
import { LayoutGroup } from "framer-motion"
import IOSNotes from "./ios-notes"
import Wordle from "./wordle"
import { IOSProfileWidget } from "./ios-profile-widget";

export default function IOSHome() {
  const [activeApp, setActiveApp] = useState<string | null>(null)
  const [showContact, setShowContact] = useState(false)

  const apps = [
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

   

        <div className="px-8 pt-24">
          <div className="-mt-4 mb-4">
            <IOSProfileWidget />
          </div>
          <div className="grid grid-cols-2 gap-y-7 gap-x-6">

            {apps.map((app) => (
              <IOSIcon
                layoutId={app.id}
                key={app.id}
                icon={app.icon}
                title={app.name}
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
  )
}
