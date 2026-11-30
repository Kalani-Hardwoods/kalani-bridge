import { IconLock } from "@tabler/icons-react"

import { getSensitiveValue, type SensitiveKey } from "@/data/sensitive"

// Shows a value from the protected store, or a lock when the viewer may not
// see it. Wrap it in <Suspense>: once sign-in exists, the check reads cookies.
export async function SensitiveValue({ name }: { name: SensitiveKey }) {
  const result = await getSensitiveValue(name)
  if (result.status === "visible") return <>{result.value}</>
  return <ProtectedPlaceholder />
}

export function ProtectedPlaceholder() {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
      <IconLock className="size-4" aria-hidden />
      Protected
    </span>
  )
}
