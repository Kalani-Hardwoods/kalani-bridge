import { findLlmsDoc, llmsDocs, markdownHeaders } from "@/lib/llms"
import { llmsSections } from "@/lib/nav"
import { sectionMarkdown } from "@/lib/section-markdown"

// Serves /llms/<slug>.md: each doc in lib/llms.ts (built at build time), and
// each sidebar section in lib/nav.ts as all of its pages in one file (built
// per request from the rendered pages).
export function generateStaticParams() {
  return llmsDocs.map((doc) => ({ file: `${doc.slug}.md` }))
}

export async function GET(req: Request, ctx: RouteContext<"/llms/[file]">) {
  const { file } = await ctx.params
  if (!file.endsWith(".md")) return new Response("Not found", { status: 404 })
  const slug = file.slice(0, -3)

  const doc = findLlmsDoc(slug)
  if (doc) return new Response(doc.body, { headers: markdownHeaders })

  const section = llmsSections.find((s) => s.slug === slug)
  if (section) {
    // The request's origin only labels links in the output; it is never fetched.
    const body = await sectionMarkdown(
      section,
      process.env.SITE_ORIGIN ?? new URL(req.url).origin
    )
    return new Response(body, { headers: markdownHeaders })
  }

  return new Response("Not found", { status: 404 })
}
