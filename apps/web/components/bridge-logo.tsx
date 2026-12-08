import Image from "next/image"

import { cn } from "@workspace/ui/lib/utils"
import bridgeLogo from "@/lib/assets/bridge_logo.svg"

export function BridgeLogo({ className }: { className?: string }) {
  return (
    <Image
      src={bridgeLogo}
      alt=""
      aria-hidden
      unoptimized
      className={cn("size-9 shrink-0 rounded-lg shadow-sm", className)}
    />
  )
}
