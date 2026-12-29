import type { Metadata, Viewport } from "next"
import { Geist_Mono, Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google"

import "@workspace/ui/globals.css"
import { cn } from "@workspace/ui/lib/utils"

export const metadata: Metadata = {
  title: {
    default: "Kalani Bridge",
    template: "Kalani Bridge | %s",
  },
  description:
    "Internal runbook for Kalani Hardwoods: replacing WebhookRelay with an AWS-native ingest path between AppSheet and Shopify.",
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
