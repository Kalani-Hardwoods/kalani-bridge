import {
  IconArrowRight,
  IconDatabase,
  IconEyeOff,
  IconFileText,
  IconKey,
  IconLock,
} from "@tabler/icons-react"

import { PageHeader } from "@/components/page-header"
import { LinkButton } from "@/components/link-button"
import { Step, Steps } from "@/components/steps"
import { CodeBlock } from "@/components/code-block"
import { pageMetadata } from "@/lib/page-metadata"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert"

export const metadata = pageMetadata("/tech/documentation")

const parts = [
  {
    icon: IconFileText,
    title: "The page",
    body: 'Renders <SensitiveValue name="…" /> inside <Suspense> where the value belongs. The page itself never contains the value.',
  },
  {
    icon: IconLock,
    title: "The access check",
    body: "data/sensitive.ts runs canViewSensitive() first. Only if it passes does anything get read or decrypted. It is server-only, so it can't end up in browser code.",
  },
  {
    icon: IconDatabase,
    title: "The database",
    body: "A Neon Postgres table, sensitive_values, that holds only ciphertext, IV and auth tag, encrypted with AES-256-GCM.",
  },
  {
    icon: IconKey,
    title: "The key",
    body: "SENSITIVE_VALUES_KEY, a random 32-byte key in base64. It lives in .env.local and in the hosting environment variables, never in the repo or the database.",
  },
]

const gotchas = [
  {
    id: "history",
    title: "Old values are still in git history",
    body: "Moving a value out of a page removes it from the current site, not from earlier commits. The AWS root email is still in plain text in the initial commit of the account page. Anyone with access to the repository can read it. Removing it means rewriting history (for example with git filter-repo) and force-pushing, which everyone with a clone has to deal with.",
  },
  {
    id: "always-locked",
    title: 'Everyone sees "Protected", even when it\'s set up',
    body: "canViewSensitive() returns false until the site has real sign-in. Setting DATABASE_URL and SENSITIVE_VALUES_KEY alone changes nothing on the page. This is on purpose: the code fails closed. Until sign-in exists, keep the real values somewhere the right people can reach, such as a shared password manager.",
  },
  {
    id: "lose-key",
    title: "Losing the key loses the values",
    body: "Nothing can decrypt the table without SENSITIVE_VALUES_KEY. Keep a copy in a password manager. If it is lost, generate a new key and store every value again with the script.",
  },
  {
    id: "rotate",
    title: "Changing the key means re-storing every value",
    body: "Rows encrypted with the old key won't decrypt with a new one. To rotate: generate a new key, update it in .env.local and in hosting, then run the script again for every key name.",
  },
  {
    id: "rename",
    title: "Renaming a key name breaks its row",
    body: "The key name (for example aws.root_email) is bound to the ciphertext as associated data, so a row can't be copied under another name. That also means renaming it in code without storing it again under the new name makes the value fail to decrypt.",
  },
  {
    id: "key-format",
    title: "The key must be exactly 32 bytes, base64",
    body: "A passphrase or a hex string won't work, and both the script and the site will refuse it. Generate it with the command in step 2.",
  },
  {
    id: "argv",
    title: "Don't pass the value on the command line",
    body: "The script asks for the value at a prompt so it never lands in shell history. Don't change it to accept the value as an argument.",
  },
  {
    id: "two-lists",
    title: "A new value name goes in two places",
    body: "The SensitiveKey type in data/sensitive.ts and ALLOWED_KEYS in scripts/set-sensitive-value.mjs. Miss the script and it refuses to store the value; miss the type and the page won't compile.",
  },
  {
    id: "access",
    title: "Setup needs Vercel and Neon access",
    body: 'Creating the table and setting the environment variables in production needs someone with access to the Neon project and the Vercel project. Without them the site still builds and runs. It just shows "Protected".',
  },
]

export default function DocumentationPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Maintenance"
        icon={IconFileText}
        crumbs={[
          { title: "IT Administrator", href: "/tech/overview" },
          { title: "Documentation" },
        ]}
        title="Keeping sensitive values out of the docs"
        description="Some runbook values, like the AWS root email, shouldn't be written into the pages. They are stored encrypted in a database and shown only to people allowed to see them. This page explains how that works and the traps to avoid."
      />

      <Alert className="border-chart-3/30 bg-chart-3/5">
        <IconEyeOff className="size-4 text-warning" />
        <AlertTitle>Where it stands today</AlertTitle>
        <AlertDescription>
          The site has no real sign-in yet, so every protected value shows as
          &quot;Protected&quot; to everyone. The Neon database and the
          production environment variables haven&apos;t been set up yet either.
          Both are fine: the site builds and runs without them.
        </AlertDescription>
      </Alert>

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">How it works</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {parts.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-border/60 bg-card/40 p-5"
            >
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-brand">
                <p.icon className="size-5" />
              </div>
              <h3 className="mt-3 font-heading text-base font-semibold">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          If the viewer isn&apos;t allowed, or either environment variable is
          missing, or no value has been stored, the page shows the
          &quot;Protected&quot; lock instead. Nothing is decrypted or sent to
          the browser unless every check passes.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">Setting it up</h2>
        <p className="text-sm text-muted-foreground">
          Needs access to the Neon project and the Vercel project. Run commands
          from <code>apps/web</code>.
        </p>
        <Steps>
          <Step n={1} title="Create the table">
            <p>
              In the Neon SQL editor, run <code>db/sensitive_values.sql</code>.
              It creates the <code>sensitive_values</code> table.
            </p>
          </Step>
          <Step n={2} title="Generate the encryption key">
            <CodeBlock
              shell
              title="powershell"
              code={`node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`}
            />
            <p>
              Save it in a password manager right away. It can&apos;t be
              recovered.
            </p>
          </Step>
          <Step n={3} title="Set the environment variables">
            <p>
              Add both to <code>apps/web/.env.local</code> (git ignores it) and
              to the Vercel project&apos;s environment variables.
            </p>
            <CodeBlock
              title=".env.local"
              code={
                "DATABASE_URL=postgres://…\nSENSITIVE_VALUES_KEY=<the base64 key>"
              }
            />
          </Step>
          <Step n={4} title="Store each value">
            <p>The script prompts for the value, encrypts it and saves it.</p>
            <CodeBlock
              shell
              title="powershell"
              code={
                "node --env-file=.env.local scripts/set-sensitive-value.mjs aws.root_email"
              }
            />
          </Step>
          <Step n={5} title="Allow the right people to see it">
            <p>
              Once the site has real sign-in, replace{" "}
              <code>canViewSensitive()</code> in <code>data/sensitive.ts</code>{" "}
              with a check of the signed-in user against the people allowed to
              see these values. Until then, nobody sees them.
            </p>
          </Step>
        </Steps>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">
          Adding a new protected value
        </h2>
        <Steps>
          <Step n={1} title="Name it in both lists">
            <p>
              Add the name to <code>SensitiveKey</code> in{" "}
              <code>data/sensitive.ts</code> and to <code>ALLOWED_KEYS</code> in{" "}
              <code>scripts/set-sensitive-value.mjs</code>.
            </p>
          </Step>
          <Step n={2} title="Store it">
            <p>Run the script with the new name, as in step 4 above.</p>
          </Step>
          <Step n={3} title="Render it">
            <CodeBlock
              language="tsx"
              code={`<Suspense fallback={<ProtectedPlaceholder />}>
  <SensitiveValue name="your.key_name" />
</Suspense>`}
            />
          </Step>
        </Steps>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">Gotchas</h2>
        <Accordion multiple className="w-full">
          {gotchas.map((g) => (
            <AccordionItem key={g.id} value={g.id}>
              <AccordionTrigger>
                <span className="font-medium">{g.title}</span>
              </AccordionTrigger>
              <AccordionContent keepMounted>
                <p>{g.body}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card/40 p-6">
        <p className="text-sm text-muted-foreground">
          The full technical notes are in <code>apps/web/db/README.md</code>.
        </p>
        <LinkButton href="/tech/overview" variant="outline">
          Back to overview
          <IconArrowRight className="size-4" />
        </LinkButton>
      </div>
    </div>
  )
}
