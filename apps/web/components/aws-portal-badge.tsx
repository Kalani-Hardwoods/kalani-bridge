import type { ReactNode } from "react"

import { Badge } from "@workspace/ui/components/badge"

export function AwsPortalBadge({
  children,
  className,
}: {
  children: ReactNode
  className: string
}) {
  return (
    <Badge
      variant={null}
      className={`${className} transition-none`}
      render={
        <a
          href="https://d-90667b0030.awsapps.com/start/#/"
          target="_blank"
          rel="noopener noreferrer"
        />
      }
    >
      {children}
      <span className="sr-only"> (opens AWS access portal in a new tab)</span>
    </Badge>
  )
}
