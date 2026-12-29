import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import {
  findSharePage,
  shareImageFile,
  shareImageSize,
  sharePages,
  siteName,
  type SharePath,
} from "@/lib/page-metadata"

// Serves /og/<page>.png, the image shown when someone shares a link. There is
// one per entry in lib/page-metadata.ts, all drawn at build time. Only those
// names work: the text never comes from the URL, so nobody can make this site
// serve an image with their own words on it.
export function generateStaticParams() {
  return (Object.keys(sharePages) as SharePath[]).map((path) => ({
    file: shareImageFile(path),
  }))
}

// The light theme's colors from globals.css, as hex because the image renderer
// does not understand oklch().
const colors = {
  background: "#fef9e6",
  foreground: "#0c090c",
  muted: "#6c5f6e",
  brand: "#8e5300",
  primary: "#f0b100",
}

// The renderer cannot read the woff2 files next/font produces, so the same two
// typefaces come from @fontsource, whose version 5 still ships woff.
const fontFile = (name: string, file: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", name, "files", file))

const [serif, sans, sansBold, logo] = await Promise.all([
  fontFile("source-serif-4", "source-serif-4-latin-600-normal.woff"),
  fontFile("plus-jakarta-sans", "plus-jakarta-sans-latin-500-normal.woff"),
  fontFile("plus-jakarta-sans", "plus-jakarta-sans-latin-700-normal.woff"),
  readFile(join(process.cwd(), "app/icon.svg"), "base64"),
])

export async function GET(_req: Request, ctx: RouteContext<"/og/[file]">) {
  const { file } = await ctx.params
  const page = findSharePage(file)
  if (!page) return new Response("Not found", { status: 404 })

  const title = page.shareTitle ?? page.title

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: colors.background,
        borderBottom: `16px solid ${colors.primary}`,
        color: colors.foreground,
        fontFamily: "Plus Jakarta Sans",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;base64,${logo}`}
          width={88}
          height={88}
          alt=""
        />
        <div style={{ fontFamily: "Source Serif 4", fontSize: 40 }}>
          {siteName}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 28, fontWeight: 700, color: colors.brand }}>
          {page.section}
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: "Source Serif 4",
            fontSize: 76,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            lineHeight: 1.45,
            color: colors.muted,
            textWrap: "balance",
          }}
        >
          {page.description}
        </div>
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [
        { name: "Source Serif 4", data: serif, weight: 600 },
        { name: "Plus Jakarta Sans", data: sans, weight: 500 },
        { name: "Plus Jakarta Sans", data: sansBold, weight: 700 },
      ],
    }
  )
}
