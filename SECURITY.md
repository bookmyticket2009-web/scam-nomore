
# Security Policy

## Reporting a Vulnerability

Please do not report security vulnerabilities in public GitHub issues.

Use GitHub's **Private vulnerability reporting** feature for this repository if enabled. If it is unavailable, contact the repository maintainer privately before sharing exploit details.

Include the following information:

- Affected version or commit.
- Vulnerability impact and severity.
- Reproduction steps.
- Relevant logs or screenshots, with sensitive information removed.
- Any suggested mitigation, if available.

Please do not include real passwords, API keys, access tokens, personal data, or live victim URLs.

The maintainers will review submitted reports and respond as soon as reasonably possible. Please allow time for investigation and remediation before publicly disclosing a vulnerability.

## Secrets and User Data

- Never commit `.env.local`, provider API keys, Supabase secret keys, OAuth client secrets, access tokens, or production database credentials.
- Keep Gemini and NVIDIA API keys on the server. Never expose them through `NEXT_PUBLIC_` variables.
- Do not embed private credentials in the Chrome extension, desktop application, Android APK, or publicly distributed files.
- Use Supabase Row Level Security (RLS) and the policies in `supabase/schema.sql`.
- Never disable RLS to work around authorization errors.
- Treat scan submissions as potentially sensitive.
- Do not submit passwords, OTPs, payment details, authentication tokens, or other secrets to the scanner.

## Scope and Limitations

Scam No More provides security indicators and risk assessments. It does not guarantee that submitted content is safe or malicious.

False positives and false negatives are possible. The application must not be treated as a replacement for professional security investigation, antivirus software, or independent verification.

## Supported Versions

Security fixes are generally prioritized for the latest published version.

Older versions may not receive security updates.
