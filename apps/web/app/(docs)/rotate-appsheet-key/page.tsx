import Link from "next/link"
import { IconInfoCircle, IconKey } from "@tabler/icons-react"

import { PageHeader } from "@/components/page-header"
import { Step, Steps } from "@/components/steps"
import { CodeBlock } from "@/components/code-block"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert"
import { formatPostDate } from "@/lib/posts"

export const metadata = { title: "Rotating the AppSheet access key" }

const update = `aws secretsmanager put-secret-value \\
  --secret-id kalani/appsheet \\
  --secret-string '{"appId":"...","accessKey":"NEW_KEY"}' \\
  --region us-west-2`

export default function RotateAppSheetKeyPage() {
  return (
    <article className="space-y-10">
      <PageHeader
        eyebrow={`Security · ${formatPostDate("2026-10-28")}`}
        icon={IconKey}
        title="Rotating the AppSheet access key"
        description="The Lambda talks to AppSheet with one API access key stored in Secrets Manager. Rotate it when someone with access leaves, or at least once a year. Done in this order, no webhook fails along the way."
      />

      <Steps>
        <Step n={1} title="Issue a second key in AppSheet">
          <p>
            In the AppSheet editor, open{" "}
            <strong>Settings → Integrations</strong> and create a new
            application access key. Leave the old one enabled — both work side
            by side until step 4.
          </p>
        </Step>

        <Step n={2} title="Write it to Secrets Manager">
          <p>
            Update the existing <code>kalani/appsheet</code> secret rather than
            creating a new one; the Lambda&apos;s execution role only allows
            reading that exact secret.
          </p>
          <CodeBlock shell code={update} />
        </Step>

        <Step n={3} title="Wait out the cache">
          <p>
            Warm Lambda containers cache the secret with a TTL (see{" "}
            <Link
              href="/get-started/deploy/lambda"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Lambda
            </Link>
            ). Give it at least one full TTL so every container has picked up
            the new key, then trigger a test create and confirm it lands in
            AppSheet.
          </p>
        </Step>

        <Step n={4} title="Revoke the old key">
          <p>
            Back in AppSheet, delete the old key. Watch the DLQ alarm for the
            next hour — if anything still held the old key, its deletes show up
            there and can be{" "}
            <Link
              href="/replay-dlq"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              replayed
            </Link>
            .
          </p>
        </Step>
      </Steps>

      <Alert className="border-primary/30 bg-primary/5">
        <IconInfoCircle className="size-4 text-primary" />
        <AlertTitle>Never paste the key anywhere else.</AlertTitle>
        <AlertDescription>
          Not in Lambda environment variables, not in this repo, not in chat.
          Secrets Manager is the only copy.
        </AlertDescription>
      </Alert>
    </article>
  )
}
