import "server-only"

import { parseHTML } from "linkedom"

import { htmlToMarkdown } from "@/lib/html-to-markdown"
import { COPY_ROOT_ATTR } from "@/lib/copy-root"
import type { NavSection } from "@/lib/nav"

// Builds /llms/<section>.md: every page in a sidebar section, rendered by this
// app and converted to Markdown with the same code the copy button uses, so
// the file always matches the pages. The pages are fetched without the
// visitor's cookies, so protected values come out as "Protected".
//
// The pages are fetched from this server's own fixed address, never from the
// Host header of the incoming request: a forged Host would otherwise make the
// server fetch from, and echo back, whatever host the caller names.

/** Where this app can reach itself. SITE_ORIGIN overrides it. */
function internalOrigin(): string {
  return (
    process.env.SITE_ORIGIN ?? `http://127.0.0.1:${process.env.PORT ?? "3000"}`
  )
}

async function pageMarkdown(path: string, publicUrl: URL): Promise<string> {
  const res = await fetch(new URL(path, internalOrigin()), {
    headers: { accept: "text/html" },
    redirect: "manual",
  })
  if (res.status !== 200) throw new Error(`${path} returned ${res.status}`)
  const { document } = parseHTML(await res.text())
  const root = document.querySelector(`[${COPY_ROOT_ATTR}]`)
  if (!root) throw new Error(`${path} has no page content`)
  return htmlToMarkdown(root as unknown as Element, publicUrl.href)
}

/**
 * Renders every page in a sidebar section as one Markdown file: a heading, the
 * section's description and a list of its pages, then each page's content
 * under a "Source:" line. A page that fails to render gets a placeholder
 * instead of failing the whole file.
 * @param section the sidebar section to render; its label becomes the
 *   top-level heading and its items are the pages, in order
 * @param origin the public origin, used only to write absolute links into the
 *   Markdown; pages are always fetched from internalOrigin()
 * @returns the section's Markdown
 */
export async function sectionMarkdown(
  section: NavSection & { label: string },
  origin: string
): Promise<string> {
  const pages = await Promise.all(
    section.items.map(async (item) => {
      const url = new URL(item.href, origin)
      try {
        return `Source: ${url.href}\n\n${await pageMarkdown(item.href, url)}`
      } catch (error) {
        // Details go to the server log, not to the caller.
        console.error(`Could not render ${item.href} as Markdown`, error)
        return `Source: ${url.href}\n\n_This page could not be rendered._\n`
      }
    })
  )

  const intro = [
    `# ${section.label}`,
    section.description ? `> ${section.description}` : "",
    section.items
      .map((item) => `- [${item.title}](${new URL(item.href, origin).href})`)
      .join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n")

  return `${intro}\n\n---\n\n${pages.join("\n---\n\n")}`
}
