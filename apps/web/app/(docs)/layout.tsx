import Link from "next/link"
import { IconArrowUpRight } from "@tabler/icons-react"

import { BridgeLogo } from "@/components/bridge-logo"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@workspace/ui/components/sidebar"
import { Separator } from "@workspace/ui/components/separator"
import { Badge } from "@workspace/ui/components/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@workspace/ui/components/breadcrumb"
import {
  DocsBreadcrumbPage,
  DocsGuideTitle,
  DocsNavigation,
} from "@/app/(docs)/docs-navigation"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh">
      <SidebarProvider>
        <Sidebar
          variant="inset"
          className="border-border/60 brand-wash [&_[data-slot=sidebar-inner]]:bg-transparent"
        >
          <SidebarHeader>
            <Link href="/" className="flex items-center gap-2.5 px-2 py-1.5">
              <BridgeLogo variant="mark" className="size-8" />
              <div className="flex flex-col leading-tight">
                <span className="font-heading text-sm font-semibold">
                  Kalani Bridge
                </span>
                <span className="text-xs text-muted-foreground">
                  <DocsGuideTitle />
                </span>
              </div>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <DocsNavigation />
          </SidebarContent>
          <SidebarFooter>
            <Link
              href="/login"
              className="flex items-center justify-between rounded-lg border border-border/60 bg-card/50 px-3 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>Internal access</span>
              <IconArrowUpRight className="size-3.5" />
            </Link>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset className="min-w-0 bg-background">
          <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b border-border/60 bg-background/80 px-4 backdrop-blur">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-1 data-vertical:h-4 data-vertical:self-center"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden sm:block">
                  <BreadcrumbLink render={<Link href="/#guides" />}>
                    All Guides
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden sm:block" />
                <BreadcrumbItem>
                  <DocsBreadcrumbPage />
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <Badge
              variant="outline"
              className="ml-auto hidden border-primary/30 bg-primary/5 font-mono text-[10px] text-brand md:inline-flex"
            >
              us-west-2 · akahione
            </Badge>
          </header>
          <div
            data-copy-root
            className="mx-auto w-full max-w-4xl px-5 py-10 content-links sm:px-8"
          >
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
