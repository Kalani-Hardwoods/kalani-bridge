/* global process, Buffer */
// Encrypts a sensitive value and writes it to Neon.
//
//   node --env-file=.env.local scripts/set-sensitive-value.mjs aws.root_email
//
// The value is typed at the prompt (not passed as an argument) so it never
// lands in shell history. Needs DATABASE_URL and SENSITIVE_VALUES_KEY.
import { createCipheriv, randomBytes } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { neon } from "@neondatabase/serverless";

const ALLOWED_KEYS = ["aws.root_email"];

const key = process.argv[2];
if (!ALLOWED_KEYS.includes(key)) {
  console.error(`Usage: set-sensitive-value.mjs <${ALLOWED_KEYS.join("|")}>`);
  process.exit(1);
}

const { DATABASE_URL, SENSITIVE_VALUES_KEY } = process.env;
if (!DATABASE_URL || !SENSITIVE_VALUES_KEY) {
  console.error("Set DATABASE_URL and SENSITIVE_VALUES_KEY first.");
  process.exit(1);
}
const keyBytes = Buffer.from(SENSITIVE_VALUES_KEY, "base64");
if (keyBytes.length !== 32) {
  console.error("SENSITIVE_VALUES_KEY must be 32 bytes, base64-encoded.");
  process.exit(1);
}

const rl = createInterface({ input: process.stdin, output: process.stdout });
const value = (await rl.question(`Value for ${key}: `)).trim();
rl.close();
if (!value) {
  console.error("No value entered; nothing written.");
  process.exit(1);
}

const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", keyBytes, iv);
cipher.setAAD(Buffer.from(key, "utf8"));
const ciphertext = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
const authTag = cipher.getAuthTag();

const sql = neon(DATABASE_URL);
await sql`
  insert into sensitive_values (key, ciphertext, iv, auth_tag)
  values (${key}, ${ciphertext.toString("base64")}, ${iv.toString("base64")}, ${authTag.toString("base64")})
  on conflict (key) do update set
    ciphertext = excluded.ciphertext,
    iv = excluded.iv,
    auth_tag = excluded.auth_tag,
    updated_at = now()
`;
console.log(`Stored ${key} (encrypted).`);
