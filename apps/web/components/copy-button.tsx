"use client"

import * as React from "react"
import { IconCheck, IconCopy, IconX } from "@tabler/icons-react"

import { Button } from "@workspace/ui/components/button"

type CopyButtonProps = {
  text: string
  label?: string
  className?: string
}

export function CopyButton({
  text,
  label = "Copy to clipboard",
  className,
}: CopyButtonProps) {
  const [status, setStatus] = React.useState<"idle" | "copied" | "failed">(
    "idle"
  )

  const onCopy = React.useCallback(() => {
    navigator.clipboard
      .writeText(text)
      .then(() => setStatus("copied"))
      .catch(() => setStatus("failed"))
      .finally(() => window.setTimeout(() => setStatus("idle"), 1600))
  }, [text])

  return (
    <Button
      variant="outline"
      size="sm"
      className={className}
      onClick={onCopy}
    >
      {status === "copied" ? (
        <IconCheck className="size-4 text-primary" />
      ) : status === "failed" ? (
        <IconX className="size-4 text-destructive" />
      ) : (
        <IconCopy className="size-4" />
      )}
      {status === "copied"
        ? "Copied"
        : status === "failed"
          ? "Copy failed"
          : label}
    </Button>
  )
}
