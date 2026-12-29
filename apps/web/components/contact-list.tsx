import { ProtectedPlaceholder } from "@/components/sensitive-value"

type Contact = { name: string; email?: string; phone?: string }

// Only pass contacts after the server has authorized the viewer.
export function ContactList({ contacts }: { contacts?: readonly Contact[] }) {
  if (!contacts?.length) return <ProtectedPlaceholder />

  return (
    <ul className="space-y-2 text-sm">
      {contacts.map(({ name, email, phone }) => (
        <li key={name} className="flex flex-wrap items-baseline gap-x-3">
          <span className="font-medium">{name}</span>
          {email && (
            <a
              href={`mailto:${email}`}
              className="break-all text-primary underline-offset-4 hover:underline"
            >
              {email}
            </a>
          )}
          {phone && (
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="whitespace-nowrap text-primary underline-offset-4 hover:underline"
            >
              {phone}
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}
