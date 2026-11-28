import type { Icon } from "@tabler/icons-react"
import type { Route } from "next"
import {
  IconActivityHeartbeat,
  IconAlertTriangle,
  IconApi,
  IconArrowsSplit,
  IconBuildingBank,
  IconCloudUpload,
  IconFunction,
  IconKey,
  IconLayoutDashboard,
  IconMailbox,
  IconReceipt2,
  IconServer2,
  IconShieldLock,
  IconUsersGroup,
} from "@tabler/icons-react"

export type NavItem = {
  title: string
  href: Route
  icon: Icon
  description?: string
}

export type NavSection = {
  /** Omit to render the group without a heading. */
  label?: string
  items: NavItem[]
}

export const nav: NavSection[] = [
  {
    items: [
      {
        title: "Overview",
        href: "/get-started/overview",
        icon: IconLayoutDashboard,
        description: "The llms.txt docs and their endpoints.",
      },
    ],
  },
  {
    label: "AWS foundation",
    items: [
      {
        title: "Account & region",
        href: "/get-started/aws/account",
        icon: IconBuildingBank,
        description: "The akahione account and us-west-2.",
      },
      {
        title: "Adding people",
        href: "/get-started/aws/users",
        icon: IconUsersGroup,
        description: "IAM Identity Center users, roles, and naming.",
      },
      {
        title: "Budget service account",
        href: "/get-started/aws/service-account",
        icon: IconKey,
        description: "The one read-only automation identity.",
      },
      {
        title: "Budget & usage",
        href: "/get-started/aws/budget",
        icon: IconReceipt2,
        description: "Live spend, caps, and where to change them.",
      },
    ],
  },
  {
    label: "Deploy the bridge",
    items: [
      {
        title: "What to build",
        href: "/get-started/deploy",
        icon: IconServer2,
        description: "Every AWS component, in build order.",
      },
      {
        title: "API Gateway",
        href: "/get-started/deploy/api-gateway",
        icon: IconApi,
        description: "Two public routes, HMAC on delete.",
      },
      {
        title: "EventBridge",
        href: "/get-started/deploy/eventbridge",
        icon: IconArrowsSplit,
        description: "Bus, rules, retries, fan-out.",
      },
      {
        title: "Lambda",
        href: "/get-started/deploy/lambda",
        icon: IconFunction,
        description: "The payload transformation, two handlers.",
      },
      {
        title: "Dead-letter queue",
        href: "/get-started/deploy/dlq",
        icon: IconMailbox,
        description: "SQS safety net on the delete path.",
      },
      {
        title: "IAM roles",
        href: "/get-started/deploy/iam-roles",
        icon: IconShieldLock,
        description: "The three least-privilege service roles.",
      },
      {
        title: "Hosting this site",
        href: "/get-started/deploy/hosting",
        icon: IconCloudUpload,
        description: "How the docs app itself runs on AWS.",
      },
    ],
  },
  {
    label: "Make it survive",
    items: [
      {
        title: "Gotchas",
        href: "/get-started/hardening",
        icon: IconAlertTriangle,
        description: "The traps in this design, and how each is closed.",
      },
      {
        title: "Monitoring",
        href: "/get-started/monitoring",
        icon: IconActivityHeartbeat,
        description: "Alarms, log retention, and the cutover checklist.",
      },
    ],
  },
]

export const flatNav: NavItem[] = nav.flatMap((section) => section.items)

export function findNav(href: string): NavItem | undefined {
  return flatNav.find((item) => item.href === href)
}
