# Protected values (Neon)

Sensitive runbook values, such as the AWS root email, are not written in the
pages. They are stored encrypted in a Neon Postgres table and shown through
`<SensitiveValue name="…" />`, which goes through `data/sensitive.ts`.

## How it protects the value

- **Encrypted before it reaches the database.** Values are encrypted with
  AES-256-GCM by `scripts/set-sensitive-value.mjs`. Neon only stores
  ciphertext; the key is the `SENSITIVE_VALUES_KEY` environment variable.
- **Shown only to allowed viewers.** `canViewSensitive()` in
  `data/sensitive.ts` decides who may see values. It returns `false` for now
  because the site has no real sign-in yet, so every viewer sees "Protected".
  Nothing is decrypted or sent to the browser until that check passes.
- **Server only.** `data/sensitive.ts` imports `server-only`, so it can't be
  bundled into client code.

## Setup (needs access to the Neon project and the hosting env vars)

1. Create a Neon database and run `db/sensitive_values.sql` in its SQL editor.
2. Generate an encryption key:

   ```powershell
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

3. Put both in `apps/web/.env.local` (git-ignored) and in the hosting
   provider's environment variables:

   ```
   DATABASE_URL=postgres://…
   SENSITIVE_VALUES_KEY=<the base64 key>
   ```

   Keep a copy of the key somewhere safe, such as a password manager. Losing
   it means the stored values can't be decrypted.

4. Store a value (you'll be prompted for it, so it stays out of shell history):

   ```powershell
   node --env-file=.env.local scripts/set-sensitive-value.mjs aws.root_email
   ```

5. Add real sign-in and replace `canViewSensitive()` with a check of the
   signed-in user against the people allowed to see these values.

## Adding a new protected value

Add its name to `SensitiveKey` in `data/sensitive.ts` and to `ALLOWED_KEYS` in
`scripts/set-sensitive-value.mjs`, store it with the script, then render it
with `<SensitiveValue name="…" />` inside `<Suspense>`.
