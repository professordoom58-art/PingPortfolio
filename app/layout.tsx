import type { Metadata } from 'next'
import './globals.css'
import { Analytics } from "@vercel/analytics/react"
import {
  CONTACT_EMAIL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  keywords: [
    "Mihir Suthar",
    "Mihir Suthar video editor",
    "Mihir Suthar portfolio",
    "Mihir Suthar motion designer",
    "video editor",
    "motion designer",
    "YouTube video editor",
    "gaming video editor",
    "motion graphics",
    "Premiere Pro",
    "After Effects",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    title: SITE_TITLE,
    description:
      "Retention-focused YouTube explainers, gaming edits, and motion graphics. Click to explore my interactive portfolio.",
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    images: [
      {
        url: "/og-preview.png",
        width: 1200,
        height: 630,
        alt: "Mihir Suthar Video Editing Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "I edit retention-focused YouTube explainers, gaming videos, and 2D motion graphics.",
    images: ["/og-preview.png"],
  },
  // Paste the code from Google Search Console here (HTML tag method) to verify ownership.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
}

/** Structured data so Google understands this site is Mihir Suthar's (helps name searches). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      email: `mailto:${CONTACT_EMAIL}`,
      jobTitle: "Video Editor & Motion Designer",
      description: SITE_DESCRIPTION,
      knowsAbout: [
        "Video editing",
        "Motion graphics",
        "YouTube explainers",
        "Gaming videos",
        "Adobe Premiere Pro",
        "Adobe After Effects",
        "Adobe Photoshop",
        "Adobe Illustrator",
      ],
      sameAs: SOCIAL_LINKS,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: SITE_TITLE,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body className="dark bg-black text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Server-rendered, visually hidden summary so crawlers index real text before client JS runs. */}
        <div className="sr-only">
          <h1>Mihir Suthar — Video Editor &amp; Motion Designer</h1>
          <p>
            Hi, I&apos;m Mihir Suthar. I edit retention-focused YouTube explainers, gaming videos, and
            motion graphics.
          </p>
          <h2>Tools</h2>
          <ul>
            <li>Adobe Premiere Pro</li>
            <li>Adobe After Effects</li>
            <li>Adobe Photoshop</li>
            <li>Adobe Illustrator</li>
          </ul>
          <h2>Contact Mihir Suthar</h2>
          <p>
            Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <ul>
            {SOCIAL_LINKS.map((href) => (
              <li key={href}>
                <a href={href} rel="me">
                  {href}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {children} <Analytics />
      </body>
    </html>
  )
}
