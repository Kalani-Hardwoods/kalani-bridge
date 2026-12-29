import Link from "next/link"
import {
  IconArrowRight,
  IconFileText,
  IconLayoutDashboard,
} from "@tabler/icons-react"

import { PageHeader } from "@/components/page-header"
import { LinkButton } from "@/components/link-button"
import { llmsDocPath, llmsFullTxt } from "@/lib/llms"
import { llmsSections } from "@/lib/nav"

export const metadata = { title: "Overview" }

const endpoints = [
  {
    href: "/llms.txt",
    type: "text/plain",
    description:
      "The index. A short summary of the Kalani Bridge project and a list of links to every guide.",
  },
  {
    href: "/llms-full.txt",
    type: "text/plain",
    description: "All guides for the Kalani Bridge project in one response.",
  },
  ...llmsSections.map((section) => ({
    href: llmsDocPath(section.slug),
    type: "text/markdown",
    description: `${section.label}: every page in the section in one file. ${section.description ?? ""}`,
  })),
]

export default function OverviewPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Overview"
        icon={IconLayoutDashboard}
        title="Get started"
        copyText={llmsFullTxt}
        description={
          <>
            This project uses AWS to bridge an AppSheet app to a Shopify
            e-commerce store.
            <br />
            <br />
            <i>
              Use the &quot;Copy to clipboard&quot; button to copy information
              for use with AI agents.
            </i>
          </>
        }
      />
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          Setup
        </h2>
        <ol>
          <li className="list-decimal list-inside">Get setup with AWS</li>
        </ol>
      </section>
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          What is llms.txt?
        </h2>
        <p>
          <a
            href="https://llmstxt.org"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            llms.txt
          </a>{" "}
          is a proposed convention for a Markdown file at the root of a site. It
          starts with the project name and a one-line summary, then lists links
          to the documents that matter, each with a short description. An AI
          agent can use this see what is available without parsing the
          site&apos;s HTML.
        </p>
        <p>
          <code className="font-mono text-foreground">/llms.txt</code> is the
          index.{" "}
          <code className="font-mono text-foreground">/llms-full.txt</code> puts
          every document into one response. Each document is also available on
          its own as a <code className="font-mono">.md</code> file.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">Endpoints</h2>
        <ul className="divide-y divide-border/60 rounded-xl border border-border/60">
          {endpoints.map((e) => (
            <li key={e.href} className="flex items-start gap-3 p-4">
              <IconFileText className="mt-0.5 size-4 shrink-0 text-primary" />
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={e.href}
                    className="font-mono text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {e.href}
                  </a>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {e.type}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{e.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-border/60 bg-card/40 p-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-heading text-lg font-semibold">
              Start setting up
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The setup steps are in the sidebar, starting with the AWS account.
              See also{" "}
              <Link
                href="/get-started/hardening"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Gotchas
              </Link>
              .
            </p>
          </div>
          <LinkButton href="/get-started/aws/account">
            Next: AWS account &amp; region
            <IconArrowRight className="size-4" />
          </LinkButton>
        </div>
      </section>
    </div>
  )
}
