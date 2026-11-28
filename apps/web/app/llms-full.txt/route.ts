import { llmsFullTxt, textHeaders } from "@/lib/llms"

export async function GET() {
  return new Response(llmsFullTxt, { headers: textHeaders })
}
