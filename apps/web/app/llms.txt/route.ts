import { llmsTxt, textHeaders } from "@/lib/llms"

export async function GET() {
  return new Response(llmsTxt, { headers: textHeaders })
}
