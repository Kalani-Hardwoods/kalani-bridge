import type { Icon } from "@tabler/icons-react"
import type { Route } from "next"
import { IconBook, IconKey, IconMailbox, IconRocket } from "@tabler/icons-react"

export type Post = {
  title: string
  href: Route
  icon: Icon
  /** One or two sentences shown on the homepage card. */
  description: string
  /** ISO date (YYYY-MM-DD) the post was published or last substantially updated. */
  date: string
  tags: string[]
  /** Optional count shown on the card, e.g. for a multi-page series. */
  pages?: number
}

// Add a post here and it shows up on the homepage and in the docs sidebar.
export const allPosts: Post[] = [
  {
    title: "IT Administrator",
    href: "/tech/overview",
    icon: IconRocket,
    description: "Set up, deploy, and monitor Kalani Bridge on AWS.",
    date: "2026-10-20",
    tags: ["Runbook", "AWS"],
    pages: 15,
  },
  {
    title: "Maintenance",
    href: "/tech/hardening",
    icon: IconRocket,
    description:
      "The full runbook for moving the AppSheet to Shopify bridge off WebhookRelay and onto AWS: account setup, people, the budget robot, every service in build order, and how to keep it running.",
    date: "2026-10-20",
    tags: ["Runbook", "AWS"],
    pages: 15,
  },
  {
    title: "User Guide",
    href: "/user-guide/overview",
    icon: IconBook,
    description:
      "Learn how the shop uses AppSheet and Shopify to manage board listings.",
    date: "2026-12-28",
    tags: ["AppSheet", "Shopify"],
    pages: 1,
  },
  {
    title: "Replaying failed deletes from the DLQ",
    href: "/replay-dlq",
    icon: IconMailbox,
    description:
      "The DLQ alarm fired. How to see what got stuck, fix the cause, and replay each Shopify delete back onto the bus without losing one.",
    date: "2026-11-02",
    tags: ["Operations", "SQS"],
  },
  {
    title: "Rotating the AppSheet access key",
    href: "/rotate-appsheet-key",
    icon: IconKey,
    description:
      "Swap the AppSheet API key the Lambda uses with no dropped webhooks: issue a new key, update Secrets Manager, wait out the cache, then revoke the old one.",
    date: "2026-10-28",
    tags: ["Security", "Secrets Manager"],
  },
]

export function findPost(href: string): Post | undefined {
  return allPosts.find((post) => post.href === href)
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}
