import type { Icon } from "@tabler/icons-react"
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
import type { Route } from "next"

export type NavItem = {
  title: string
  href: Route
  icon: Icon
  description?: string
}

export type NavSection = {
  /** Omit to render the group without a heading. */
  label?: string
  /** One line describing the section, shown on the overview. */
  description?: string
  /** Serves every page in the section as one file at /llms/<slug>.md. */
  slug?: string
  items: NavItem[]
}

export const nav: NavSection[] = [
  {
    items: [
      {
        title: "Overview",
        href: "/tech/overview",
        icon: IconLayoutDashboard,
        description: "The llms.txt docs and their endpoints.",
      },
    ],
  },
  {
    label: "AWS foundation",
    slug: "aws-foundation",
    description:
      "The AWS account, the people who can sign in to it, and the one read-only robot.",
    items: [
      {
        title: "Account information",
        href: "/tech/aws/account",
        icon: IconBuildingBank,
        description: "The akahione account and us-west-2.",
      },
      {
        title: "Adding people",
        href: "/tech/aws/users",
        icon: IconUsersGroup,
        description: "IAM Identity Center users, roles, and naming.",
      },
      {
        title: "Budget monitor role",
        href: "/tech/aws/service-account",
        icon: IconKey,
        description: "The one read-only automation identity.",
      },
    ],
  },
  {
    label: "Deploy the bridge",
    slug: "deploy-the-bridge",
    description:
      "Every AWS service in the bridge, built by hand in the console, in order.",
    items: [
      {
        title: "What to build",
        href: "/tech/deploy",
        icon: IconServer2,
        description: "Every AWS component, in build order.",
      },
      {
        title: "API Gateway",
        href: "/tech/deploy/api-gateway",
        icon: IconApi,
        description: "Two public routes, HMAC on delete.",
      },
      {
        title: "EventBridge",
        href: "/tech/deploy/eventbridge",
        icon: IconArrowsSplit,
        description: "Bus, rules, retries, fan-out.",
      },
      {
        title: "Lambda",
        href: "/tech/deploy/lambda",
        icon: IconFunction,
        description: "The payload transformation, two handlers.",
      },
      {
        title: "Dead-letter queue",
        href: "/tech/deploy/dlq",
        icon: IconMailbox,
        description: "SQS safety net on the delete path.",
      },
      {
        title: "IAM roles",
        href: "/tech/deploy/iam-roles",
        icon: IconShieldLock,
        description: "The three least-privilege service roles.",
      },
      {
        title: "Hosting this site",
        href: "/tech/deploy/hosting",
        icon: IconCloudUpload,
        description: "How the docs app itself runs on AWS.",
      },
    ],
  },
  {
    label: "Maintenance",
    slug: "maintenance",
    description:
      "Keeping the bridge healthy: known traps, alarms and spend, and how secrets stay out of the docs.",
    items: [
      {
        title: "Gotchas",
        href: "/tech/hardening",
        icon: IconAlertTriangle,
        description: "The traps in this design, and how each is closed.",
      },
      {
        title: "Monitoring",
        href: "/tech/monitoring",
        icon: IconActivityHeartbeat,
        description: "Alarms, spend, and the cutover checklist.",
      },
      {
        title: "Documentation",
        href: "/tech/documentation",
        icon: IconFileText,
        description: "How sensitive values are kept out of the docs.",
      },
    ],
  },
]

export const userGuideNav: NavSection[] = [
  {
    items: [
      {
        title: "Overview",
        href: "/user-guide/overview",
        icon: IconLayoutDashboard,
      },
    ],
  },
]

/** The sections served as combined Markdown files. */
export const llmsSections = nav.filter(
  (section): section is NavSection & { label: string; slug: string } =>
    Boolean(section.label && section.slug)
)

export const flatNav: NavItem[] = nav.flatMap((section) => section.items)

export function findNav(href: string): NavItem | undefined {
  return flatNav.find((item) => item.href === href)
}
