import { llmsSections } from "@/lib/nav"

// Plain-text (Markdown) versions of the runbook's "start here" material, served
// to agents at /llms.txt, /llms-full.txt and /llms/<slug>.md. The wording
// matches what used to be the Overview, Architecture and Leaving WebhookRelay
// pages word for word; edit it here and every endpoint picks it up.

export type LlmsDoc = {
  slug: string
  title: string
  /** One line for the llms.txt index. */
  description: string
  body: string
}

export const llmsDocs: LlmsDoc[] = [
  {
    slug: "overview",
    title: "The Kalani webhook bridge",
    description: "What this bridge is and why it exists.",
    body: `# The Kalani webhook bridge

We are replacing WebhookRelay with an AWS-native ingest path for the two inbound flows that keep AppSheet and Shopify in sync. This runbook is the single place to set it up — and to find things later without digging through the AWS console.

## The webhook bridge that keeps hardwood inventory in sync.

Kalani Hardwoods photographs every one-of-a-kind slab in an AppSheet app; those boards flow into the Shopify store automatically. This is the internal runbook for moving that bridge off WebhookRelay and onto AWS — set up once, by hand, then it just runs.

### Feature parity, without the vendor

Everything WebhookRelay did — public endpoints, transforms, routing, durable retries — rebuilt on AWS primitives you own.

### Manual by design

Sensitive setup stays in the AWS console by hand. No self-serve user system, no automation with write access. Locked down on purpose.

### One read-only robot

The only automation identity is a service account that can read the budget and usage — nothing else.

### Everything you need is in the sidebar.

AWS account setup, adding teammates, the read-only budget robot, and step-by-step deploys for each service in the bridge.

Internal documentation for Kalani Hardwoods. Not affiliated with AWS, Shopify, Google AppSheet, or WebhookRelay.

## At a glance

| Inbound flows | Region | Automation identities |
|---|---|---|
| 2 — create + delete | us-west-2 — closest to Hawaiʻi | 1 — read-only budget |

## The two flows

### Flow 1 · create — Board creation

A Transloadit "assembly complete" callback carries the finished S3 photo URLs. The bridge writes those URLs and a ready flag onto the AppSheet row; the existing bot then pushes the product to Shopify.

### Flow 2 · delete — Product delete (cascade)

A Shopify products/delete webhook removes the matching AppSheet row, which cascades deletes across related tables. This path is HMAC-verified and protected by a dead-letter queue.

## The path, end to end

Source webhook (Transloadit · Shopify) → API Gateway (2 routes · throttled) → EventBridge (bus + rules) → Lambda (reshape payload) → AppSheet API (row upsert / delete)

Want the reasoning behind each hop — and why EventBridge sits in the middle instead of a direct API Gateway → Lambda wire? [Read the architecture breakdown](/llms/architecture.md).

## Ground rules for this project

### Set up manually, run automatically.

Every sensitive step — creating IAM roles, deploying services, issuing keys — is done by a human in the AWS console. Once it is done, the bridge runs on its own with no ongoing manual work.

### This site is documentation, not the bridge.

The AWS service code (API Gateway, Lambda, EventBridge) lives in separate, locked-down repositories. This app only documents the setup and reads a little budget data. See [Hosting this site](/get-started/deploy/hosting).

### No self-serve accounts.

There is no dynamic user system. People are added by hand in IAM Identity Center. The only non-human identity is the read-only budget service account.

## Recommended reading order

Architecture → AWS account → add people → budget robot → deploy each service.
`,
  },
  {
    slug: "architecture",
    title: "Architecture, hop by hop",
    description: "The end-to-end ingest path, component by component.",
    body: `# Architecture, hop by hop

A single ingest path handles both inbound flows. Everything downstream — S3 storage, Shopify, and the AppSheet bots — stays exactly as it is today.

Source webhook (Transloadit · Shopify) → API Gateway (2 routes · throttled) → EventBridge (bus + rules) → Lambda (reshape payload) → AppSheet API (row upsert / delete)

## Components to build

| Component | What it does | Replaces |
|---|---|---|
| API Gateway | Two public HTTPS routes — one per flow, each throttled to single-digit RPS. | WebhookRelay Inputs |
| Verifier Lambda | Checks the webhook signature against the raw body, then puts the event on the bus. Holds no AppSheet credentials. | WebhookRelay signature checks |
| EventBridge | One event bus plus one rule per flow. Routes matching events to the Lambda; owns retries. | WebhookRelay routing rules |
| Transform Lambda | Reshapes each payload into the AppSheet API shape. Two idempotent handlers in one function, capped at 5 concurrent. | WebhookRelay Functions |
| SQS (DLQ) | Dead-letter queue on the delete path, alarmed on depth, so a momentary AppSheet outage never drops a deletion. | WebhookRelay durable retries |
| CloudWatch | Alarms on DLQ depth, failed invocations, and gateway 5xx — plus a catch-all rule logging every event that reaches the bus. | WebhookRelay delivery log |
| IAM roles | Four least-privilege roles, each scoped to this account: API GW → bus, verifier → bus, EventBridge → Lambda, Lambda → Secrets Manager. | — |

## The two flows, step by step

### Board creation

1. Transloadit finishes an assembly and POSTs "assembly complete" with the S3 photo URLs.
2. The notification's signature is verified — this route writes to a live storefront, so it is not open ingest.
3. API Gateway (create route) puts an event on the bus, trimmed to the fields the transform reads.
4. EventBridge rule matches the create detail-type and invokes the Lambda.
5. Lambda reshapes the payload and calls the AppSheet API to update the row with photo URLs + a ready flag. Writing the same URLs twice is a no-op, so a duplicate delivery is harmless.
6. The existing AppSheet bot sees the ready row and pushes the product to Shopify.

### Product delete

1. Shopify fires products/delete when a product is removed.
2. API Gateway hands it to the verifier Lambda, which checks the HMAC against the raw bytes — an authorizer cannot do this, because API Gateway never gives an authorizer the body.
3. A valid event goes on the bus and the route answers 200 immediately, well inside Shopify's 5-second window.
4. The delete rule invokes the transform Lambda, which looks the board up by Shopify ID and deletes it by key — a row that is already gone counts as success, so duplicate deliveries are safe.
5. The AppSheet response is inspected, not just its status code: the API reports failed rows inside a 200.
6. If AppSheet is unreachable, EventBridge retries for up to 24 hours; only then does the event land in the SQS DLQ, which is alarmed so a human actually replays it.

## Why EventBridge in the middle?

A direct API Gateway → Lambda wire would be simpler. Here is why the bus earns its place.

### Durability on the delete cascade

Deletions are the unforgiving path — a dropped delete leaves orphaned rows across the cascade. EventBridge gives automatic retries with backoff, and pairs with an SQS dead-letter queue so a momentary AppSheet outage never loses a deletion.

### One consistent shape for both flows

The create flow is more forgiving, but keeping both flows on one bus keeps the mental model and the code uniform: everything is an event with a detail-type and a rule.

### Room to fan out later

A bus makes it trivial to add targets without touching the ingest code — a Slack notification, a CloudWatch log archive, a metrics dashboard — each as an extra rule on the same event.

### What the bus costs us, honestly

Two things. The sender no longer learns whether the work succeeded — the route answers 200 as soon as the event is accepted, so Shopify's own retry mechanism stops protecting us and the DLQ has to. And an event that matches no rule is discarded with no error anywhere, which is why a catch-all logging rule is part of the build rather than a nice-to-have. Both are worth paying for durability on the delete path; neither is free.

## Read the gotchas before you build any of this

Several obvious ways to implement the path above do not work — a Lambda authorizer cannot see the body it would need to verify, an IAM role cannot authorize dead-letter delivery, and an AppSheet delete against the wrong column reports success while doing nothing. [The gotchas page](/get-started/hardening) lists each one and what this design does instead.

## Unchanged by this migration

S3 storage, the Shopify store, and the AppSheet bots keep working exactly as they do today. We are only swapping the webhook transport in the middle.
`,
  },
  {
    slug: "webhookrelay",
    title: "What WebhookRelay did for us",
    description: "What WebhookRelay did, and its AWS equivalent.",
    body: `# What WebhookRelay did for us

WebhookRelay is a hosted webhook gateway: durable public endpoints, in-transit transforms, rules-based routing, and retry until it lands. To migrate confidently we need to know exactly which of its features we lean on — and the AWS primitive that takes over each job.

## The features we actually use

Everything else WebhookRelay offers — tunnels, custom domains, SSO, Kubernetes operators, the testing bin — is out of scope: this is a small, internal, one-way bridge.

### Inputs (public endpoints)

Stable public URLs that third parties post to. → API Gateway route

Each Input is a unique URL like https://xyz.hooks.webhookrelay.com that Shopify or Transloadit points at. Every event is saved to durable storage the moment it arrives.

### Outputs (destinations)

Where events get delivered, with retries. → EventBridge target → Lambda

Outputs define the destination — a public API or a localhost dev box — with override headers, timeouts, filtering, and long-period durable retries.

### Functions (transformations)

JS/Lua snippets that reshape payloads in transit. → Lambda handler

The core of our usage: transform payloads, modify headers, drop unwanted requests, and call external APIs — exactly the reshaping that gets a webhook into the AppSheet API shape.

### Routing rules

Multi-level filters that pick a destination. → EventBridge rule

Each Output can carry rule groups that filter and route webhooks based on their contents. We use this to separate the create flow from the delete flow.

### Durable retries

Exponential backoff, up to a 30-day window. → EventBridge retry + SQS DLQ

Every event is stored, delivered, and retried with exponential backoff until it lands — across short blips, medium outages, and extended downtime.

### Logs & monitoring

Real-time delivery status and attempt history. → CloudWatch Logs + metrics

Live visibility into every event, delivery status, and per-attempt history — plus alerts on anomalies like missing fields or empty responses.

## Feature parity map

| WebhookRelay | AWS equivalent | Notes |
|---|---|---|
| Input / public endpoint | API Gateway route | One per flow |
| Signature verification | HMAC check in API Gateway / Lambda | Delete route |
| Routing rule | EventBridge rule | Match on detail-type |
| Function (transform) | Lambda handler | Two handlers, one fn |
| Output + durable retry | EventBridge retry policy | Backoff |
| Dropped-delivery safety net | SQS dead-letter queue | Delete path |
| Webhook logs | CloudWatch Logs | Per-invocation |

## The one thing to get right: the transform

The heart of our WebhookRelay usage is the Function that reshapes each payload into the AppSheet API shape. That logic moves verbatim into the Lambda. Everything else is plumbing.
`,
  },
]

export function findLlmsDoc(slug: string): LlmsDoc | undefined {
  return llmsDocs.find((doc) => doc.slug === slug)
}

export const llmsDocPath = (slug: string) => `/llms/${slug}.md`

const summary = `# Kalani webhook bridge

> Internal runbook for moving C to Shopify webhook bridge off WebhookRelay and onto AWS.

Kalani Hardwoods photographs every one-of-a-kind slab in an AppSheet app; those boards flow into the Shopify store automatically. These files describe the bridge, its architecture, and what it replaces, as plain Markdown.`

export const llmsTxt = `${summary}

## Docs

${llmsDocs
  .map(
    (doc) => `- [${doc.title}](${llmsDocPath(doc.slug)}): ${doc.description}`
  )
  .join("\n")}
- [Full documentation](/llms-full.txt): All of the above in a single file

## Runbook sections

${llmsSections
  .map(
    (section) =>
      `- [${section.label}](${llmsDocPath(section.slug)}): ${section.description ?? ""}`
  )
  .join("\n")}

## Optional

- [Runbook on the web](/get-started/overview): The HTML docs, including AWS setup and deploy steps
`

export const llmsFullTxt = `${summary}

${llmsDocs.map((doc) => doc.body).join("\n---\n\n")}`

export const textHeaders = { "Content-Type": "text/plain; charset=utf-8" }
export const markdownHeaders = {
  "Content-Type": "text/markdown; charset=utf-8",
}
