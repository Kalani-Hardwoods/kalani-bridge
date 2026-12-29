import {
  IconArrowRight,
  IconBuildingBank,
  IconId,
  IconMail,
  IconMapPin,
  IconShieldCheck,
  IconUserShield,
} from "@tabler/icons-react"

import { PageHeader } from "@/components/page-header"
import { LinkButton } from "@/components/link-button"
import { CopyButton } from "@/components/copy-button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@workspace/ui/components/item"
import { Badge } from "@workspace/ui/components/badge"
import { Alert, AlertTitle } from "@workspace/ui/components/alert"
import { Separator } from "@workspace/ui/components/separator"
import Link from "next/link"
import { Suspense } from "react"
import {
  ProtectedPlaceholder,
  SensitiveValue,
} from "@/components/sensitive-value"
import { pageMetadata } from "@/lib/page-metadata"

export const metadata = pageMetadata("/tech/aws/account")

const account = [
  { icon: IconId, label: "Account name", value: "akahione" },
  { icon: IconId, label: "Account ID", value: "312635943953", mono: true },
  { icon: IconMail, label: "Root email", sensitive: "aws.root_email" as const },
  { icon: IconMapPin, label: "Preferred region", value: "us-west-2 (Oregon)" },
]

export default function AwsAccountPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="AWS foundation"
        icon={IconBuildingBank}
        crumbs={[
          { title: "IT Administrator", href: "/tech/overview" },
          { title: "Account information" },
        ]}
        title="AWS account information"
        description="Fundamental information about the AWS account."
      />
      <Card className="border-border/60 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <IconShieldCheck className="size-5 text-brand" />
            Access portal
          </CardTitle>
          <CardDescription>
            <b>Bookmark this link</b>. It is where people log in to reach the
            console.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
            <code className="font-mono text-sm break-all text-foreground/90">
              https://d-90667b0030.awsapps.com/start/#/
            </code>
            <CopyButton
              text="https://d-90667b0030.awsapps.com/start/#/"
              className="shrink-0"
            />
          </div>
          <Separator className="bg-border/60" />
          <Item className="p-0">
            <ItemMedia variant="icon">
              <IconUserShield className="size-5 text-brand" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="flex items-center gap-2">
                Which role to use
                <Badge className="bg-primary/15 text-brand hover:bg-primary/15">
                  KalaniBridgeDeployer
                </Badge>
              </ItemTitle>
              <ItemDescription className="line-clamp-none">
                For day-to-day work on the bridge, use KalaniBridgeDeployer. It
                has only the necessary permissions. Switch to
                AdministratorAccess only for tasks that need it, such as
                creating IAM roles or adding people. Compare{" "}
                <Link href="/tech/aws/users">all permission levels</Link>.{" "}
                <i>
                  Need even more access? See{" "}
                  <Link href="/tech/hardening#super-admin">super admin</Link>.
                </i>
              </ItemDescription>
            </ItemContent>
          </Item>
        </CardContent>
      </Card>
      <section className="grid gap-4 sm:grid-cols-2">
        {account.map((a) => (
          <Item key={a.label} variant="outline" className="border-border/60">
            <ItemMedia variant="icon">
              <a.icon className="size-5" />
            </ItemMedia>
            <ItemContent>
              <ItemDescription>{a.label}</ItemDescription>
              <ItemTitle className={a.mono ? "font-mono" : undefined}>
                {a.sensitive ? (
                  <Suspense fallback={<ProtectedPlaceholder />}>
                    <SensitiveValue name={a.sensitive} />
                  </Suspense>
                ) : (
                  a.value
                )}
              </ItemTitle>
            </ItemContent>
          </Item>
        ))}
      </section>

      <Alert className="border-primary/30 bg-primary/5">
        <IconMapPin className="size-4 text-brand" />
        <AlertTitle>
          Always build in us-west-2. For more information, see{" "}
          <Link href="/tech/hardening#billing">cost efficiency</Link>.
        </AlertTitle>
      </Alert>

      <LinkButton href="/tech/aws/users" className="float-right">
        Next: Adding people
        <IconArrowRight className="size-4" />
      </LinkButton>
    </div>
  )
}
