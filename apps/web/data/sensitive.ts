import "server-only"

import { createDecipheriv } from "node:crypto"
import { neon } from "@neondatabase/serverless"

// Data access layer for sensitive runbook values (root email and similar).
// Values live in the Neon table `sensitive_values`, encrypted with AES-256-GCM
// before they are written (see scripts/set-sensitive-value.mjs), so the
// database only ever holds ciphertext. This module is the only place that
// decrypts them, and it does so only for a viewer who passes canViewSensitive().
// See db/README.md for setup.

export type SensitiveKey = "aws.root_email"

export type SensitiveResult =
  | { status: "visible"; value: string }
  | { status: "locked" }
  | { status: "unconfigured" }

// Fails closed. The site has no real sign-in yet (app/login is a mockup), so
// nobody can see sensitive values. When sign-in exists, replace this with a
// session check against an allowlist of people who may see them.
async function canViewSensitive(): Promise<boolean> {
  return false
}

function decrypt(
  key: SensitiveKey,
  row: { ciphertext: string; iv: string; auth_tag: string },
  secret: string
): string {
  const keyBytes = Buffer.from(secret, "base64")
  if (keyBytes.length !== 32) {
    throw new Error("SENSITIVE_VALUES_KEY must be 32 bytes, base64-encoded")
  }
  const decipher = createDecipheriv(
    "aes-256-gcm",
    keyBytes,
    Buffer.from(row.iv, "base64")
  )
  // The row's key is bound as associated data, so a ciphertext copied onto
  // another row fails to decrypt instead of showing up under the wrong label.
  decipher.setAAD(Buffer.from(key, "utf8"))
  decipher.setAuthTag(Buffer.from(row.auth_tag, "base64"))
  return Buffer.concat([
    decipher.update(Buffer.from(row.ciphertext, "base64")),
    decipher.final(),
  ]).toString("utf8")
}

export async function getSensitiveValue(
  key: SensitiveKey
): Promise<SensitiveResult> {
  if (!(await canViewSensitive())) return { status: "locked" }

  const databaseUrl = process.env.DATABASE_URL
  const secret = process.env.SENSITIVE_VALUES_KEY
  if (!databaseUrl || !secret) return { status: "unconfigured" }

  const sql = neon(databaseUrl)
  const rows = (await sql`
    select ciphertext, iv, auth_tag
    from sensitive_values
    where key = ${key}
  `) as { ciphertext: string; iv: string; auth_tag: string }[]

  const row = rows[0]
  if (!row) return { status: "unconfigured" }
  return { status: "visible", value: decrypt(key, row, secret) }
}
