import { cn } from "@workspace/ui/lib/utils"

const tree =
  "M1 29Q1 19 10 18Q11 11 21 12C26 3 39 7 40 16Q48 16 46 25Q37 25 29 29Q23 33 22 41C21 57 21 64 31 71Q15 67 3 73C13 64 14 53 12 38Q11 30 2 29ZM12 23Q17 26 18 32Q22 25 33 21Q23 21 19 25Z"

export function BridgeLogo({
  variant = "tile",
  className,
}: {
  variant?: "tile" | "mark"
  className?: string
}) {
  const tile = variant === "tile"

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={cn("size-9 shrink-0", tile && "drop-shadow-sm", className)}
    >
      {tile && <rect width="100" height="100" rx="23" fill="#FEF9E6" />}
      <g
        color="#733E0A"
        className={tile ? undefined : "dark:text-inherit"}
        fill="currentColor"
        stroke="currentColor"
        transform={tile ? "translate(8 16.4) scale(.84)" : "translate(0 10)"}
      >
        <path d={tree} />
        <path transform="translate(100 0) scale(-1 1)" d={tree} />
        <g
          fill="none"
          stroke="#f0b100"
          className={tile ? undefined : "dark:stroke-current"}
          strokeLinecap="round"
        >
          <path d="M18 37Q50 62 82 37" strokeWidth="5" />
          <path d="M34 47V63M50 50V65M66 47V63" strokeWidth="4" />
          <path d="M18 58Q50 71 82 58" strokeWidth="7" />
        </g>
      </g>
    </svg>
  )
}
