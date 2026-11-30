import Link from "next/link"
import { IconAlertTriangle, IconMailbox } from "@tabler/icons-react"

import { PageHeader } from "@/components/page-header"
import { Step, Steps } from "@/components/steps"
import { CodeBlock } from "@/components/code-block"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert"
import { formatPostDate } from "@/lib/posts"

export const metadata = { title: "Replaying failed deletes from the DLQ" }

const peek = `aws sqs receive-message \\
  --queue-url https://sqs.us-west-2.amazonaws.com/312635943953/kalani-bridge-delete-dlq \\
  --max-number-of-messages 10 \\
  --message-attribute-names All \\
  --visibility-timeout 0 \\
  --region us-west-2`

const depth = `aws sqs get-queue-attributes \\
  --queue-url https://sqs.us-west-2.amazonaws.com/312635943953/kalani-bridge-delete-dlq \\
  --attribute-names ApproximateNumberOfMessages \\
  --region us-west-2`

export default function ReplayDlqPage() {
  return (
    <article className="space-y-10">
      <PageHeader
        eyebrow={`Operations · ${formatPostDate("2026-11-02")}`}
        icon={IconMailbox}
        title="Replaying failed deletes from the DLQ"
        description="The kalani-bridge-dlq-not-empty alarm means at least one Shopify product delete never reached AppSheet. Nothing is lost yet: the event is waiting in SQS for up to 14 days. Here is how to get it home."
      />

      <Steps>
        <Step n={1} title="Look before you touch anything">
          <p>
            Peek at the stuck messages without hiding them from other readers. A
            visibility timeout of 0 leaves them in place.
          </p>
          <CodeBlock shell code={peek} />
          <p>
            Each body is the original EventBridge event. Note the Shopify
            product IDs and the <code>ERROR_CODE</code> /{" "}
            <code>ERROR_MESSAGE</code> attributes — they say why delivery
            failed.
          </p>
        </Step>

        <Step n={2} title="Fix the cause first">
          <p>
            Replaying into a broken target just refills the queue. The usual
            suspects:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              AppSheet API returned 401 — the key was rotated or revoked. See{" "}
              <Link
                href="/rotate-appsheet-key"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Rotating the AppSheet access key
              </Link>
              .
            </li>
            <li>
              Lambda throttled or timed out — check its CloudWatch logs for the
              same time window.
            </li>
            <li>
              The row was already gone — harmless; the delete can be dropped.
            </li>
          </ul>
        </Step>

        <Step n={3} title="Replay: receive, put, then delete">
          <p>
            Use the replay script from the{" "}
            <Link
              href="/get-started/deploy/dlq"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              dead-letter queue guide
            </Link>
            . Order matters: put the event back on the{" "}
            <code>kalani-bridge</code> bus <em>before</em> deleting the SQS
            message, so a crash halfway through duplicates a delete instead of
            losing one. Deletes are idempotent, so a duplicate is safe.
          </p>
        </Step>

        <Step n={4} title="Confirm the queue is empty">
          <CodeBlock shell code={depth} />
          <p>
            Once it reads <code>0</code>, the alarm clears on its next
            five-minute evaluation. Spot-check one replayed product ID in
            AppSheet to be sure the row is gone.
          </p>
        </Step>
      </Steps>

      <Alert className="border-destructive/30 bg-destructive/5">
        <IconAlertTriangle className="size-4 text-destructive" />
        <AlertTitle>Don&apos;t purge the queue.</AlertTitle>
        <AlertDescription>
          &ldquo;Purge&rdquo; in the SQS console deletes every message for good.
          Those are real Shopify deletions; purging them leaves orphaned rows in
          AppSheet that nobody will notice.
        </AlertDescription>
      </Alert>
    </article>
  )
}
