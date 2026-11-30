import type { Icon } from "@tabler/icons-react"
import type { Route } from "next"
import {
  IconActivityHeartbeat,
  IconAlertTriangle,
  IconApi,
  IconArrowsSplit,
  IconBuildingBank,
  IconCloudUpload,
  IconFileText,
  IconFunction,
  IconKey,
  IconLayoutDashboard,
  IconMailbox,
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
        title: "Account information",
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
        title: "Budget monitor role",
        href: "/get-started/aws/service-account",
        icon: IconKey,
        description: "The one read-only automation identity.",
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
    label: "Maintenance",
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
        description: "Alarms, spend, and the cutover checklist.",
      },
      {
        title: "Documentation",
        href: "/get-started/documentation",
        icon: IconFileText,
        description: "How sensitive values are kept out of the docs.",
      },
    ],
  },
]

export const flatNav: NavItem[] = nav.flatMap((section) => section.items)

export function findNav(href: string): NavItem | undefined {
  return flatNav.find((item) => item.href === href)
}
