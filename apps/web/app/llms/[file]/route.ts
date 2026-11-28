import { findLlmsDoc, llmsDocs, markdownHeaders } from "@/lib/llms"

// Serves /llms/<slug>.md for each doc in lib/llms.ts.
export function generateStaticParams() {
  return llmsDocs.map((doc) => ({ file: `${doc.slug}.md` }))
}

export async function GET(_req: Request, ctx: RouteContext<"/llms/[file]">) {
  const { file } = await ctx.params
  const doc = file.endsWith(".md") ? findLlmsDoc(file.slice(0, -3)) : undefined
  if (!doc) return new Response("Not found", { status: 404 })
  return new Response(doc.body, { headers: markdownHeaders })
}
