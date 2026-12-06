# Security Policy

## Reporting a vulnerability

Please do not report security vulnerabilities in public GitHub issues. Use GitHub's **Private vulnerability reporting** feature for this repository if it is enabled. If it is not enabled, contact the repository maintainer privately before sharing exploit details.

Include the affected version, impact, reproduction steps, and any relevant logs. Do not include real passwords, API keys, access tokens, personal data, or live victim URLs.

## Secrets and user data

- Never commit `.env.local`, provider API keys, Supabase secret keys, OAuth client secrets, access tokens, or production database credentials.
- Keep Gemini/NVIDIA keys on the server. Do not expose them through `NEXT_PUBLIC_` variables.
- Use Supabase Row Level Security and the policies in `supabase/schema.sql`; do not disable RLS to work around authorization errors.
- Treat scan submissions as potentially sensitive. Do not submit passwords, OTPs, payment details, or other secrets to the scanner.

## Scope

This project provides risk indicators, not a guarantee that content is safe or malicious. False positives and false negatives are possible.
