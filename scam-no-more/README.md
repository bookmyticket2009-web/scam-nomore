# Scam No More

**Think Before You Click. Scam No More.**

Scam No More is an AI-assisted scam-risk checker for suspicious messages, emails, links, fake offers, and social-engineering attempts. It explains warning signs and recommends safer next steps.

> AI assessments are not proof. The checker can make mistakes and must not be treated as a guarantee that content is safe or malicious.

## Technology

- Next.js 15, React 19, TypeScript and Tailwind CSS
- Supabase Auth, PostgreSQL and Row Level Security
- Google Gemini (default) or NVIDIA AI (optional)
- Chrome extension

The original Python scanner and connector are retained under `legacy/` for reference; the active web API is implemented with Next.js route handlers.

## Features

- Email/password signup and login.
- Google OAuth sign-in (one-click after provider setup).
- Email confirmation and password reset/recovery.
- Protected personal dashboard with total scan count, recent high-risk count, saved-report count and account verification status.
- AI-powered content analysis (Gemini by default, NVIDIA optional) with risk score, confidence, explanation, warning signs, tactics and recommended actions.
- Private scan history. A scan is only reported as successful after Supabase confirms it was saved; save failures return an actionable error instead of silently losing the report.
- Save/unsave reports and browse the Saved Reports library.
- Submit correct/incorrect feedback with an optional comment.
- Account settings for display name, email change and password change.
- Chrome extension using a Supabase access token and the deployed API.
- Row Level Security policies for scans, saved reports, feedback and profiles.

## GitHub repository setup

1. Create a new **public** repository on GitHub named `scam-no-more`.
2. Upload the contents of this project folder (the folder containing `package.json`) to the repository root. Do not upload `.env.local`, `node_modules`, `.next`, or any API keys.
3. In GitHub, open **Settings → General** and confirm the repository visibility you want.
4. Add a license only after choosing the terms you want others to use the project under. Without a license, public visibility does not grant permission to reuse, modify, or distribute the code.
5. GitHub Actions will run type-checking and a production build on pushes and pull requests to `main` or `master`. The workflow uses placeholder environment values and does not call the AI provider.

### Publish from Windows PowerShell

Run these commands from the project folder after creating the empty GitHub repository. Replace the URL with your own repository URL.

```powershell
git init
git add .
git status
git commit -m "Initial public release: Scam No More 2.3.0"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/scam-no-more.git
git push -u origin main
```

Review `git status` before committing. If a secret is ever committed, removing it in a later commit is not enough: rotate/revoke it immediately and clean the Git history.

## 1. Install

Requirements: Node.js 20.9+ and npm.

```powershell
npm install
Copy-Item .env.example .env.local
```

Set these values in `.env.local`:

- `NVIDIA_API_KEY`: your NVIDIA API key (server only).
- `NVIDIA_MODEL`: `nvidia/nemotron-3.5-lightning-30b-a3b`.
- `NVIDIA_TIMEOUT`: timeout in milliseconds; capped at 55000 to fit the serverless route timeout.
- `NEXT_PUBLIC_SUPABASE_URL`: Project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: paste your `sb_publishable_...` key here. The variable name is retained for compatibility with the current Supabase SSR client.
- `NEXT_PUBLIC_APP_URL`: `http://localhost:3000` locally; production URL on Vercel.

This version does **not** use the Supabase `sb_secret_...` key. Do not add it to browser code or expose it. Never commit `.env.local`.

## 2. Set up Supabase

1. Open Supabase Dashboard -> SQL Editor.
2. Run the complete `supabase/schema.sql` file. It creates the scans, saved_reports, report_feedback and profiles tables with Row Level Security.
3. Open Authentication -> URL Configuration. Set the local Site URL to `http://localhost:3000` and add `http://localhost:3000/auth/callback` to Redirect URLs.
4. Under Authentication -> Providers, enable Email.
5. To enable one-click Google sign-in, open Authentication -> Sign In / Providers -> Google and switch it ON. Add the OAuth Client ID and Client Secret from Google Cloud Console, then save. In Google Cloud Console -> APIs & Services -> Credentials, create an OAuth Client ID of type Web application. Add `http://localhost:3000` as an Authorized JavaScript origin. Add the exact Supabase callback URL shown on the Google provider settings page (usually `https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback`) as an Authorized redirect URI. Paste the Google Client ID and Client Secret into Supabase and save. The app's `/auth/callback` is the post-login destination; Google's redirect URI must be the Supabase callback URL.
6. For production, add your Vercel domain and `https://YOUR-DOMAIN/auth/callback` to Supabase Redirect URLs and update `NEXT_PUBLIC_APP_URL` in Vercel.

Email confirmation is controlled by Supabase Auth settings. The signup screen displays a confirmation notice when confirmation is required. Forgot password sends a recovery email; the reset page lets the user set a new password.

## 3. Run locally

```powershell
npm run dev
```

Open http://localhost:3000, create an account, confirm the email if required, and sign in. Visit `/dashboard`, `/saved` and `/settings`.

## 4. Deploy to Vercel

1. Push the project to GitHub and import it into Vercel.
2. Add the environment variables from `.env.local` in Vercel Project Settings -> Environment Variables.
3. Set `NEXT_PUBLIC_APP_URL` to your production domain.
4. Deploy and add the production callback URL in Supabase Auth URL Configuration.
5. Redeploy after changing environment variables.

The original Python HTTPServer cannot be deployed unchanged to Vercel. `/app/api/analyze/route.ts` is the Vercel-compatible API route. The original Python server is preserved under `legacy/`.

## 5. Chrome extension

1. Edit `extension/config.js` and set `SCAM_NO_MORE_API` to your deployed Vercel origin (without a trailing slash).
2. Open `chrome://extensions`, enable Developer mode, choose Load unpacked and select `extension/`.
3. Sign in to the website, open Dashboard and copy the extension access token.
4. Paste the token into the extension's account connection area and save.

The token is a temporary Supabase access token. Anyone holding it can act as the account until it expires. Never share it; refresh it when needed.

## Notes and limitations

The Gemini and NVIDIA requests are capped at 55 seconds. The API route has a 60-second maximum duration and returns a clear timeout response rather than hanging indefinitely. If you still see a timeout locally, try a shorter sample message and check the terminal output for provider quota or network errors.

- Extension scanning reads selected webpage text or pasted text; it does not silently inspect all pages or intercept Android SMS.
- Google Messages for Web can be used by selecting message text in the browser. Native Android SMS integration needs a separate Android app and explicit SMS permissions.
- Submitted URLs are assessed as text; this version does not fetch websites, follow redirects or query a commercial threat-intelligence feed.
- Pasted email content is assessed; full headers and attachments are not inspected.
- AI results are indicators, not proof. No AI scam checker can be guaranteed 100% precise. Accuracy depends on available evidence and changing attacker tactics. This release analyzes submitted text; it does not verify sender identity, fetch URLs, follow redirects, inspect attachments or query a live threat-intelligence database. It may produce false positives and false negatives. Never enter passwords, OTPs, payment information or other secrets into the scanner.
- Account deletion and admin moderation are not included in this release.


## AI provider configuration

The scanner uses Google Gemini by default. Create an API key in Google AI Studio and add it to `.env.local`. The API route uses a bounded 55-second request timeout and returns a clear timeout/quota/authentication error:

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your_google_ai_studio_api_key
GEMINI_MODEL=gemini-3.5-flash
GEMINI_TIMEOUT_MS=55000
```

To use the existing NVIDIA integration instead, set `AI_PROVIDER=nvidia` and configure `NVIDIA_API_KEY` and `NVIDIA_MODEL`. Keep all provider keys on the server; never prefix them with `NEXT_PUBLIC_`. Restart the development server after changing environment variables.


## Report persistence troubleshooting

Every successful analysis must be inserted into `public.scans` before the API returns a successful report. If Supabase rejects the insert, the API now returns `REPORT_SAVE_FAILED` rather than showing an apparently successful but unsaved report. In Supabase Dashboard -> SQL Editor, run the complete current `supabase/schema.sql` file. Confirm the signed-in user is used for the request and that the `scans` table has RLS enabled with the included select and insert policies. Check the browser Network response and the Next.js terminal for the underlying Supabase error. Do not disable RLS to work around this.

## Accuracy and limitations

The project does not claim 100% detection accuracy. The model prompt requires evidence-based explanations, conservative scoring and explicit uncertainty when sender identity, link destination or external reputation cannot be checked. For stronger detection, future work should add safe URL expansion and redirect analysis, reputable threat-intelligence feeds, email-header authentication checks (SPF/DKIM/DMARC), domain-age and certificate signals, attachment sandboxing, multilingual evaluation datasets, human-reviewed test sets, and ongoing false-positive/false-negative measurement. These capabilities must be implemented and validated before describing the scanner as highly accurate.

## Roadmap: desktop and mobile releases (planned, not included in this web release)

After the core web application and detection pipeline are complete, the project roadmap includes: Windows `.exe` installer, Android `.apk`, macOS application, iOS application, and Linux packages. These are future deliverables, not current build outputs. Each platform will require its own packaging, signing, permissions, privacy review, compatibility testing and release process. iOS distribution will use Apple's supported app distribution process rather than an APK.
