import { cn } from "@workspace/ui/lib/utils"

export function BridgeLogo({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="8 8 84 84"
      fill="none"
      className={cn("size-9 shrink-0", className)}
    >
      <g stroke="currentColor" strokeLinecap="round">
        <path d="M16 24V76M84 24V76" strokeWidth="9" />
        <path d="M16 30Q50 61 84 30" strokeWidth="7" />
        <path d="M33 42V66M50 46V68M67 42V66" strokeWidth="6" />
        <path d="M16 60Q50 75 84 60" strokeWidth="9" />
      </g>
    </svg>
  )
}
