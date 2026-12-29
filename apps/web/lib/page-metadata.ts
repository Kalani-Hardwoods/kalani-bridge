import type { Metadata } from "next"

import { findPost } from "@/lib/posts"

// Titles, descriptions and Open Graph tags for every page. A page picks its
// entry up with `export const metadata = pageMetadata("/its/path")`, and
// app/og/[file]/route.tsx draws a share image for each entry, so adding a page
// here is all it takes to give it a complete link preview.
//
// These are readable by anyone with the link, signed in or not. Never put a
// sensitive value in one.

export const siteName = "Kalani Bridge"

type SharePage = {
  /** The browser tab title. The root layout adds the site name to it. */
  title: string
  /** The link preview's title, when the tab title is too terse on its own. */
  shareTitle?: string
  /** One or two sentences, ideally under 160 characters. */
  description: string
  /** The small label above the title on the share image. */
  section: string
}

export const sharePages = {
  "/": {
    title: siteName,
    shareTitle: "The webhooks that keep hardwood inventory in sync",
    description:
      "Internal runbook for Kalani Hardwoods: replacing WebhookRelay with an AWS-native ingest path between AppSheet and Shopify.",
    section: "AppSheet to Shopify",
  },
  "/login": {
    title: "Sign in",
    shareTitle: "Sign in to Kalani Bridge",
    description:
      "Sign in to view setup guides, deploy steps, and live budget figures for the Kalani Hardwoods AWS bridge.",
    section: "Internal access",
  },
  "/user-guide/overview": {
    title: "Overview",
    shareTitle: "User guide",
    description:
      "Learn how the shop uses AppSheet and Shopify to manage board listings.",
    section: "AppSheet and Shopify",
  },
  "/replay-dlq": {
    title: "Replaying failed deletes from the DLQ",
    description:
      "The DLQ alarm fired. How to see what got stuck, fix the cause, and replay each Shopify delete without losing one.",
    section: "Operations",
  },
  "/rotate-appsheet-key": {
    title: "Rotating the AppSheet access key",
    description:
      "Swap the AppSheet API key the Lambda uses with no dropped webhooks: issue, update, wait out the cache, then revoke.",
    section: "Security",
  },
  "/tech/overview": {
    title: "IT Administrator Overview",
    description: "Set up, deploy, and monitor Kalani Bridge on AWS.",
    section: "IT administrator",
  },
  "/tech/aws/account": {
    title: "AWS account & region",
    description:
      "Fundamental information about the AWS account and region the bridge runs in.",
    section: "AWS foundation",
  },
  "/tech/aws/users": {
    title: "Adding people",
    shareTitle: "Adding people to the AWS organization",
    description:
      "How to add people by hand in IAM Identity Center, and what each AWS role allows.",
    section: "AWS foundation",
  },
  "/tech/aws/service-account": {
    title: "Budget monitor role",
    description:
      "The only automation identity in the account. It reads cost and budget data, and can create, change, or delete nothing.",
    section: "AWS foundation",
  },
  "/tech/console/budgets": {
    title: "Change a budget in AWS",
    description:
      "Where to raise the cap, adjust an alert threshold, or change who gets notified in AWS Billing.",
    section: "Console reference",
  },
  "/tech/deploy": {
    title: "What to build",
    shareTitle: "Everything to build, in order",
    description:
      "The AWS components that make up the bridge, built inside-out: roles and the safety net first, the public front door last.",
    section: "Deploy the bridge",
  },
  "/tech/deploy/api-gateway": {
    title: "API Gateway",
    shareTitle: "API Gateway: two public routes, built last",
    description:
      "The front door: an HTTP API with one route per flow, and a Shopify HMAC check before a delete reaches the bus.",
    section: "Deploy the bridge",
  },
  "/tech/deploy/eventbridge": {
    title: "EventBridge",
    shareTitle: "EventBridge: one bus, one rule per flow",
    description:
      "The durable middle of the bridge. One custom bus receives both flows, and a rule per flow invokes the Lambda.",
    section: "Deploy the bridge",
  },
  "/tech/deploy/lambda": {
    title: "Lambda",
    shareTitle: "Lambda: the transform, in one function",
    description:
      "One Lambda, two handlers. It reshapes each payload into the AppSheet API shape and makes the call.",
    section: "Deploy the bridge",
  },
  "/tech/deploy/dlq": {
    title: "Dead-letter queue",
    shareTitle: "Dead-letter queue: the delete-path safety net",
    description:
      "An SQS queue that catches any delete EventBridge couldn't deliver, so it can be inspected and replayed instead of vanishing.",
    section: "Deploy the bridge",
  },
  "/tech/deploy/iam-roles": {
    title: "IAM roles",
    shareTitle: "IAM roles: four, each the smallest possible",
    description:
      "Build these first. Each role trusts exactly one AWS service and grants only the actions that hop needs.",
    section: "Deploy the bridge",
  },
  "/tech/deploy/hosting": {
    title: "Hosting this site",
    shareTitle: "Hosting this runbook on AWS",
    description:
      "How the docs app runs separately from the bridge, with one AWS capability: the read-only budget role.",
    section: "Deploy the bridge",
  },
  "/tech/hardening": {
    title: "Gotchas",
    shareTitle: "Gotchas: the traps in this design",
    description:
      "Every way the bridge as first sketched would have failed in production, and how each one is closed.",
    section: "Maintenance",
  },
  "/tech/monitoring": {
    title: "Monitoring",
    shareTitle: "Monitoring: how you find out something broke",
    description:
      "Alarms, spend, and the cutover checklist for a bridge that runs unattended.",
    section: "Maintenance",
  },
  "/tech/documentation": {
    title: "Documentation",
    shareTitle: "Keeping sensitive values out of the docs",
    description:
      "How sensitive runbook values are stored encrypted, shown only to people allowed to see them, and the traps to avoid.",
    section: "Maintenance",
  },
} as const satisfies Record<string, SharePage>

export type SharePath = keyof typeof sharePages

/** The share image's file name: "/tech/deploy" is "tech-deploy.png". */
export function shareImageFile(path: SharePath): string {
  return `${path === "/" ? "home" : path.slice(1).replaceAll("/", "-")}.png`
}

export function findSharePage(file: string): SharePage | undefined {
  const paths = Object.keys(sharePages) as SharePath[]
  const path = paths.find((p) => shareImageFile(p) === file)
  return path && sharePages[path]
}

export const shareImageSize = { width: 1200, height: 630 }

/**
 * The origin that link previews point at. Set SITE_ORIGIN when hosting
 * anywhere but Vercel, which supplies its own. A preview deployment uses its
 * own address, so its images are the ones built from that branch.
 */
export function publicOrigin(): string {
  if (process.env.SITE_ORIGIN) return process.env.SITE_ORIGIN
  const host =
    process.env.VERCEL_ENV === "preview"
      ? (process.env.VERCEL_BRANCH_URL ?? process.env.VERCEL_URL)
      : process.env.VERCEL_PROJECT_PRODUCTION_URL
  return host
    ? `https://${host}`
    : `http://localhost:${process.env.PORT ?? 3000}`
}

/**
 * Next.js replaces a layout's whole `openGraph` object with the page's rather
 * than merging the two, so each page needs every field. Twitter/X tags are
 * filled in from these.
 */
export function pageMetadata(path: SharePath) {
  const page: SharePage = sharePages[path]
  const post = findPost(path)
  const title = page.shareTitle ?? page.title
  const isArticle = path !== "/" && path !== "/login"

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      siteName,
      locale: "en_US",
      url: path,
      title,
      description: page.description,
      images: [
        {
          url: `/og/${shareImageFile(path)}`,
          ...shareImageSize,
          type: "image/png",
          alt: `${title} (${siteName})`,
        },
      ],
      ...(isArticle
        ? {
            type: "article",
            section: page.section,
            ...(post && {
              publishedTime: `${post.date}T00:00:00Z`,
              tags: post.tags,
            }),
          }
        : { type: "website" }),
    },
  } satisfies Metadata
}
