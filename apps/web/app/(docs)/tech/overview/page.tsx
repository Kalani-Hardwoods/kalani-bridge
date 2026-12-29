import Link from "next/link"
import {
  IconArrowRight,
  IconFileText,
  IconLayoutDashboard,
} from "@tabler/icons-react"

import { ContactList } from "@/components/contact-list"
import { Step, Steps } from "@/components/steps"
import { PageHeader } from "@/components/page-header"
import { LinkButton } from "@/components/link-button"
import { llmsDocPath, llmsFullTxt } from "@/lib/llms"
import { llmsSections } from "@/lib/nav"

export const metadata = { title: "IT Administrator Overview" }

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
        title={metadata.title}
        copyText={llmsFullTxt}
        description={
          <>
            This project uses AWS to bridge an AppSheet app to a Shopify
            e-commerce store.
          </>
        }
      />
      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          Purpose
        </h2>
        <p>
          When a board is ready to be posted on the Shopify, a person at the
          shop will use a tablet or phone to take a picture using the AppSheet
          app.
        </p>
        <p>
          Additional information is added about the board, such as dimensions,
          and it will be used accordingly in the Shopify page.
        </p>
        <p>
          It can be used to modify listings, but you have to delete and add a
          new one.
        </p>
        <p>
          For example, let&apos;s say you want to change the price of a board.
          You would delete the old listing and add it again with the new price.
        </p>
      </section>

      <section className="space-y-6 [&_p_a]:font-medium [&_p_a]:text-primary [&_p_a]:underline [&_p_a]:underline-offset-4">
        <h2 className="font-heading text-xl font-semibold">Setup</h2>
        <Steps>
          <Step n={1} title="Confirm your AWS account and region">
            <p>
              Open the <Link href="/tech/aws/account">account guide</Link> and
              sign in through the AWS access portal. Select the akahione account
              and use US West (Oregon), <code>us-west-2</code>, for the bridge.
            </p>
          </Step>
          <Step n={2} title="Check your permissions">
            <p>
              Use the <Link href="/tech/aws/users">access guide</Link> to
              confirm your role in IAM Identity Center. If you need additional
              permissions to deploy the bridge, contact the AWS account
              administrator.
            </p>
          </Step>
          <Step n={3} title="Build the bridge">
            <p>
              Review the <Link href="/tech/hardening">known issues</Link> before
              you start. Follow the{" "}
              <Link href="/tech/deploy">deployment guide</Link> in order. Create
              the IAM roles and dead-letter queue, deploy the Lambda functions,
              configure EventBridge rules, then add the two API Gateway routes.
            </p>
          </Step>
          <Step n={4} title="Test both workflows and the alerts">
            <p>
              In a copy of AppSheet, delete a test row through the API and
              confirm that related records disappear. Test a board creation
              event and check the photo links on the matching row. Configure the{" "}
              <Link href="/tech/monitoring">alarms</Link> and confirm that a
              test alert reaches your inbox.
            </p>
          </Step>
          <Step n={5} title="Switch over from WebhookRelay">
            <p>
              Follow the <Link href="/tech/monitoring">cutover checklist</Link>.
              Switch Transloadit first and verify that a new board appears in
              Shopify. Then switch the Shopify deletion webhook, delete a test
              product, and check that the AppSheet records are gone and the
              queue is empty. Keep WebhookRelay available for rollback until
              both workflows have run for a full day without errors.
            </p>
          </Step>
        </Steps>
        <LinkButton href="/tech/aws/account">
          Start with the AWS account
          <IconArrowRight className="size-4" />
        </LinkButton>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          Monitoring and troubleshooting
        </h2>
        <p>
          If a listing is missing or a deleted board still appears in AppSheet,
          check the{" "}
          <Link className="underline" href="/tech/monitoring">
            bridge alarms
          </Link>{" "}
          and logs for the affected event. For failed deliveries to the deletion
          handler, inspect the{" "}
          <Link className="underline" href="/tech/deploy/dlq">
            dead-letter queue
          </Link>
          . Fix the cause before replaying the event, then verify the result in
          AppSheet.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">Who to contact?</h2>
        <ContactList />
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
    </div>
  )
}
