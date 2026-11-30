-- Encrypted store for sensitive runbook values (see db/README.md).
-- Only ciphertext is stored; the key lives in SENSITIVE_VALUES_KEY, never here.
create table if not exists sensitive_values (
  key         text primary key,
  ciphertext  text not null,  -- base64, AES-256-GCM
  iv          text not null,  -- base64, 12 random bytes per write
  auth_tag    text not null,  -- base64, GCM tag
  updated_at  timestamptz not null default now()
);
