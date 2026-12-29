import Link from "next/link"
import { IconArrowRight, IconArrowUp, IconMapPin } from "@tabler/icons-react"

import { BridgeLogo } from "@/components/bridge-logo"
import { LinkButton } from "@/components/link-button"
import { GuidesList } from "@/components/guides-list"
import { AwsPortalBadge } from "@/components/aws-portal-badge"

export default function LandingPage() {
  return (
    <div id="top" className="flex min-h-svh flex-col">
      <div className="brand-wash">
        <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <div className="flex items-center gap-2.5">
            <BridgeLogo />
            <span className="font-heading text-lg font-semibold">
              Kalani Bridge — AppSheet to Shopify
            </span>
          </div>
          <div className="flex items-center gap-2">
            <LinkButton href="/login" variant="ghost" size="sm">
              Sign in
            </LinkButton>
            <LinkButton href="/tech/overview" size="sm">
              Get started
              <IconArrowRight className="size-4" />
            </LinkButton>
          </div>
        </header>

        <section className="mx-auto w-full max-w-6xl px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
          <AwsPortalBadge className="mb-6 gap-1.5 border-primary/30 bg-primary/5 py-1 text-brand">
            <IconMapPin className="size-3.5" />
            Waimānalo, Hawaiʻi · us-west-2
          </AwsPortalBadge>
          <h1 className="max-w-4xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            The webhooks that keep{" "}
            <span className="text-brand">hardwood inventory</span> in sync.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Use AWS to sync AppSheet with the Shopify e-commerce store.
          </p>
        </section>
      </div>

      <section
        id="guides"
        className="mx-auto w-full max-w-6xl px-6 pt-12 pb-24"
      >
        <h2 className="pb-4 font-heading text-xl font-semibold text-foreground">
          Reference manual
        </h2>
        <div className="max-w-3xl">
          <GuidesList />
        </div>
      </section>

      <footer className="mt-auto border-t bg-muted/30">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-heading font-semibold">
            <BridgeLogo className="size-7 text-brand" />
            Kalani Bridge
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground [&_a]:py-2 [&_a:hover]:text-brand"
          >
            <Link href="/user-guide/overview">User guide</Link>
            <Link href="/tech/overview">IT administrator</Link>
            <a href="#top" className="flex items-center gap-1">
              Back to top
              <IconArrowUp aria-hidden="true" className="size-4" />
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
