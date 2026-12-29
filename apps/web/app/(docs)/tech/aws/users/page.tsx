import Link from "next/link"
import {
  IconArrowRight,
  IconCrown,
  IconInfoCircle,
  IconReceipt2,
  IconRocket,
  IconShieldLock,
  IconTool,
  IconUserPlus,
  IconUsersGroup,
} from "@tabler/icons-react"

import { PageHeader } from "@/components/page-header"
import { LinkButton } from "@/components/link-button"
import { Step, Steps } from "@/components/steps"
import { CodeBlock } from "@/components/code-block"
import { pageMetadata } from "@/lib/page-metadata"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Badge } from "@workspace/ui/components/badge"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@workspace/ui/components/alert"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"

export const metadata = pageMetadata("/tech/aws/users")

const roles = [
  {
    icon: IconCrown,
    name: "Super admin",
    policy: "AWS account root user (unrestricted)",
    badge: "Root user",
    tone: "destructive" as const,
    who: "Sign in to the regular AWS console (not the Identity Center link) with the account's root email and password to perform certain tasks like closing the account, changing the root email, and restoring access if Identity Center breaks.",
    keep: "1 person, with MFA on the root email",
    wide: true,
  },
  {
    icon: IconShieldLock,
    name: "Administrator",
    set: "AdministratorAccess",
    policy: "AdministratorAccess",
    badge: "1 hour session",
    tone: "destructive" as const,
    who: "The second-highest level, and the highest you can assign through Identity Center. Use it only when a task needs it: adding people, creating IAM roles, storing secrets, editing budgets, or deleting bridge resources.",
    keep: "1–2 people max",
  },
  {
    icon: IconRocket,
    name: "Bridge deployer",
    set: "KalaniBridgeDeployer",
    group: "BridgeDeployers",
    policy: "ViewOnlyAccess + bridge resources only",
    badge: "4 hour session",
    tone: "primary" as const,
    who: "The day-to-day role. Ships changes to the bridge: Lambda code, API Gateway routes, EventBridge rules, the queue, and alarms, in us-west-2 only. It can't create IAM roles, read secrets directly, manage people, or change the other websites in this account.",
    keep: "Whoever maintains the bridge",
  },
  {
    icon: IconTool,
    name: "Bridge operator",
    set: "KalaniBridgeOperator",
    group: "BridgeOperators",
    policy: "ViewOnlyAccess + logs and replay",
    badge: "8 hour session",
    tone: "primary" as const,
    who: "Day-to-day operations: reading the bridge's CloudWatch logs and alarms, and replaying failed events from the dead-letter queue. No code or configuration changes.",
    keep: "On-call / support",
  },
  {
    icon: IconReceipt2,
    name: "Billing viewer",
    set: "KalaniBillingViewer",
    group: "BillingViewers",
    policy: "AWSBillingReadOnlyAccess",
    badge: "8 hour session",
    tone: "muted" as const,
    who: "Read-only. Checks spend, budgets, and usage. It can't change budgets or payment methods, or see any other resource.",
    keep: "Anyone who watches cost",
  },
]

export default function AwsUsersPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="AWS foundation"
        icon={IconUsersGroup}
        crumbs={[
          { title: "IT Administrator", href: "/tech/overview" },
          { title: "Adding people" },
        ]}
        title="Adding people to the AWS organization"
        description="More information about AWS roles."
      />

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">
          The five permission levels
        </h2>
        <p className="text-sm text-muted-foreground">
          Listed from most to least access. Super admin is the AWS root user and
          lives outside Identity Center. The other four are permission sets.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {roles.map((r) => (
            <Card
              key={r.name}
              className={
                r.wide
                  ? "flex flex-col border-border/60 bg-card/50 sm:col-span-2"
                  : "flex flex-col border-border/60 bg-card/50"
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div
                    className={
                      r.tone === "destructive"
                        ? "flex size-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive"
                        : r.tone === "muted"
                          ? "flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground"
                          : "flex size-10 items-center justify-center rounded-lg bg-primary/10 text-brand"
                    }
                  >
                    <r.icon className="size-5" />
                  </div>
                  <Badge
                    variant="outline"
                    className="font-mono text-[10px] text-muted-foreground"
                  >
                    {r.badge}
                  </Badge>
                </div>
                <CardTitle className="pt-2 text-base">{r.name}</CardTitle>
                {r.set && (
                  <CardDescription className="font-mono text-xs">
                    set: {r.set}
                    {r.group && <> · group: {r.group}</>}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent className="flex-1 space-y-3">
                <p className="text-sm text-muted-foreground">{r.who}</p>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="font-mono text-[10px]">
                    {r.policy}
                  </Badge>
                </div>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">
                Typical holders: {r.keep}
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-heading text-xl font-semibold">
          Adding a new user
        </h2>
        <Steps>
          <Step n={1} title="Open the Identity Center users list">
            <p>
              From the console, go to{" "}
              <strong>IAM Identity Center → Users</strong> using
              AdministratorAccess. Set the region selector to{" "}
              <strong>us-east-1</strong>, where Identity Center is managed. The
              bridge itself is still built in us-west-2.
            </p>
          </Step>
          <Step n={2} title="Create the user">
            <p>
              Choose <strong>Add user</strong>. Use the <code>first.last</code>{" "}
              username convention and the person&apos;s real email. Send the
              email invitation — the user sets their own password and MFA. You
              never type or see their password.
            </p>
          </Step>
          <Step n={3} title="Add them to one group">
            <p>
              Under <strong>Groups</strong>, add them to the one group that
              matches their job from the list above. The group already carries
              the right permission set for the akahione account, so there is
              nothing else to attach.
            </p>
            <p>
              Administrator has no group on purpose. Assign it to a named person
              under <strong>AWS accounts</strong>, and give them an everyday
              group too so they don&apos;t work as an administrator all day.
            </p>
          </Step>
          <Step n={4} title="Confirm the session duration">
            <p>
              Shorter is safer. Administrators get 1 hour; everyday roles get
              4–8. The user re-authenticates through the portal when a session
              expires.
            </p>
          </Step>
          <Step n={5} title="Verify from the portal">
            <p>
              Have the user sign in at the access portal, register MFA, and
              confirm they see only the akahione account with the expected role.
            </p>
            <CodeBlock
              shell
              title="access portal"
              code={"open https://d-90667b0030.awsapps.com/start/#/"}
            />
          </Step>
        </Steps>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-xl font-semibold">
          New naming conventions
        </h2>
        <p className="text-sm text-muted-foreground">
          Consistent names make the assignment screen readable at a glance.
        </p>
        <div className="overflow-hidden rounded-xl border border-border/60">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead>Thing</TableHead>
                <TableHead>Convention</TableHead>
                <TableHead className="hidden sm:table-cell">Example</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="border-border/50">
                <TableCell>Permission set</TableCell>
                <TableCell className="text-muted-foreground">
                  Kalani + purpose (PascalCase)
                </TableCell>
                <TableCell className="hidden font-mono text-xs sm:table-cell">
                  KalaniBridgeOperator
                </TableCell>
              </TableRow>
              <TableRow className="border-border/50">
                <TableCell>Group</TableCell>
                <TableCell className="text-muted-foreground">
                  plural role name
                </TableCell>
                <TableCell className="hidden font-mono text-xs sm:table-cell">
                  BridgeOperators
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      <Alert className="border-primary/30 bg-primary/5">
        <IconUserPlus className="size-4 text-brand" />
        <AlertTitle>Off-boarding is the same list, in reverse</AlertTitle>
        <AlertDescription>
          When someone leaves, disable their user in Identity Center, then
          delete it. They can&apos;t sign in again, but a role session that is
          already open can last until it expires, up to 8 hours. This only works
          if nobody has a standalone IAM user, access key, or shared password,
          so check <strong>IAM → Users</strong> for leftovers too.
        </AlertDescription>
      </Alert>

      <Alert className="border-border/60">
        <IconInfoCircle className="size-4" />
        <AlertTitle>Permission sets, not IAM users</AlertTitle>
        <AlertDescription>
          In Identity Center, a &quot;role&quot; is a{" "}
          <strong>permission set</strong> for the akahione account, given to
          people through a group. Grant the narrowest one that lets someone do
          their job. Use AdministratorAccess only when a task truly needs it,
          and <Link href="/tech/hardening#super-admin">super admin</Link> only
          for the few tasks that require root.
        </AlertDescription>
      </Alert>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border/60 bg-card/40 p-6">
        <p className="text-sm text-muted-foreground">
          People are covered. Now the one robot we allow.
        </p>
        <LinkButton href="/tech/aws/service-account">
          Next: Budget service account
          <IconArrowRight className="size-4" />
        </LinkButton>
      </div>
    </div>
  )
}
