"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@workspace/ui/components/sidebar"
import { BreadcrumbPage } from "@workspace/ui/components/breadcrumb"
import { findNav, nav } from "@/lib/nav"
import { findPost } from "@/lib/posts"

// Only the pieces that depend on the current pathname live here; the rest of
// the docs chrome is rendered on the server by app/(docs)/layout.tsx.

export function DocsBreadcrumbPage() {
  const pathname = usePathname()
  const current = findNav(pathname) ?? findPost(pathname)

  return <BreadcrumbPage>{current?.title ?? "Page"}</BreadcrumbPage>
}

export function DocsNavigation() {
  const pathname = usePathname()
  const inGetStarted = pathname.startsWith("/get-started")

  return (
    <>
      {inGetStarted
        ? nav.map((section) => (
            <SidebarGroup key={section.label ?? section.items[0]?.href}>
              {section.label ? (
                <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
              ) : null}
              <SidebarGroupContent>
                <SidebarMenu>
                  {section.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        render={<Link href={item.href} />}
                        isActive={pathname === item.href}
                        tooltip={item.title}
                      >
                        <item.icon className="size-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))
        : null}
    </>
  )
}
