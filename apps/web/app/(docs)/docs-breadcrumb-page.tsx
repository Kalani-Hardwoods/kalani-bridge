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

// Only the pieces that depend on the current pathname live here; the rest of
// the docs chrome is rendered on the server by app/(docs)/layout.tsx.

export function DocsBreadcrumbPage() {
  const pathname = usePathname()
  const current = findNav(pathname)

  return <BreadcrumbPage>{current?.title ?? "Page"}</BreadcrumbPage>
}
