import type { Metadata, Viewport } from "next"
import { Geist_Mono, Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google"

import "@workspace/ui/globals.css"
import { cn } from "@workspace/ui/lib/utils"
import { pageMetadata, publicOrigin, siteName } from "@/lib/page-metadata"

// The homepage uses these as they are; every other page replaces them with its
// own entry in lib/page-metadata.ts.
export const metadata: Metadata = {
  ...pageMetadata("/"),
  metadataBase: new URL(publicOrigin()),
  title: {
    default: siteName,
    template: `${siteName} | %s`,
  },
  twitter: { card: "summary_large_image" },
}

// The theme follows the system setting in CSS alone; see globals.css. These
// match --background so the browser's own UI blends in.
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c090c" },
  ],
}

const fontHeading = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-heading",
})

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        fontSans.variable,
        fontHeading.variable
      )}
    >
      <body>{children}</body>
    </html>
  )
}
