"use client"

import * as React from "react"
import { IconCheck, IconCopy, IconX } from "@tabler/icons-react"

import { cn } from "@workspace/ui/lib/utils"
import { Button } from "@workspace/ui/components/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@workspace/ui/components/tooltip"
import { COPY_ROOT_ATTR } from "@/lib/copy-root"
import { htmlToMarkdown } from "@/lib/html-to-markdown"

type CopyButtonProps = {
  /** Fixed text to copy. */
  text?: string
  /** Builds the text at click time; used when `text` is not given. */
  getText?: () => string
  label?: string
  className?: string
}

export function CopyButton({
  text,
  getText,
  label = "Copy to clipboard",
  className,
}: CopyButtonProps) {
  const [status, setStatus] = React.useState<"idle" | "copied" | "failed">(
    "idle"
  )

  const onCopy = React.useCallback(() => {
    Promise.resolve()
      .then(() => navigator.clipboard.writeText(text ?? getText?.() ?? ""))
      .then(() => setStatus("copied"))
      .catch(() => setStatus("failed"))
      .finally(() => window.setTimeout(() => setStatus("idle"), 1600))
  }, [text, getText])

  return (
    <Button
      variant="outline"
      size="sm"
      className={cn("text-muted-foreground", className)}
      onClick={onCopy}
    >
      {status === "copied" ? (
        <IconCheck className="size-4 text-brand" />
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

const COPY_DISABLED_MESSAGE =
  "AI documentation is disabled until the writing process is complete."

/**
 * Stands in for the page copy button while the docs are being written. Uses
 * aria-disabled, not disabled, so it still gets the hover and focus events
 * that open the tooltip.
 */
export function DisabledCopyButton({ className }: { className?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        closeOnClick={false}
        render={
          <Button
            variant="outline"
            size="sm"
            aria-disabled="true"
            aria-description={COPY_DISABLED_MESSAGE}
            className={cn(
              "cursor-not-allowed text-muted-foreground opacity-50",
              className
            )}
          />
        }
      >
        <IconCopy className="size-4" />
        Copy to clipboard
      </TooltipTrigger>
      <TooltipContent>{COPY_DISABLED_MESSAGE}</TooltipContent>
    </Tooltip>
  )
}

/** Copies the current docs page, as Markdown, to the clipboard. */
export function CopyPageButton({ className }: { className?: string }) {
  const getText = React.useCallback(() => {
    const root = document.querySelector(`[${COPY_ROOT_ATTR}]`)
    if (!root) throw new Error("No page content to copy")
    return htmlToMarkdown(root, window.location.href)
  }, [])

  return <CopyButton getText={getText} className={className} />
}
