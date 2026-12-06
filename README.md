
# Scam No More

**Think Before You Click. Scam No More.**

Scam No More is an AI-powered scam detection platform designed to help people identify suspicious messages, phishing emails, fraudulent links, fake offers and social-engineering attempts.

It analyzes submitted content, highlights warning signs, explains potential risks and recommends safer next steps.

> **Important:** AI detection is not a guarantee. Results can contain false positives and false negatives. Always verify suspicious requests independently.

---

## Features

- **AI Scam Detection** — Analyze suspicious messages, emails, links and offers.
- **Risk Assessment** — Receive a risk score, confidence estimate and explanation.
- **Warning Signs** — Understand suspicious language and social-engineering tactics.
- **Recommended Actions** — Get practical safety recommendations.
- **User Accounts** — Email/password authentication and Google OAuth.
- **Personal Dashboard** — View scan statistics and recent activity.
- **Scan History** — Store and review previous scan reports.
- **Saved Reports** — Save important reports for later.
- **Feedback System** — Submit feedback on detection results.
- **Chrome Extension** — Analyze selected webpage text while browsing.
- **Cross-Platform Support** — Web, Windows, Android and Linux.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | Next.js 15, React 19, TypeScript |
| Styling | Tailwind CSS |
| Authentication | Supabase Auth |
| Database | Supabase PostgreSQL |
| Database Security | Row Level Security |
| AI Detection | Google Gemini |
| Optional AI Provider | NVIDIA AI |
| Desktop Framework | Tauri 2 |
| Browser Extension | Chrome Extension |
| Hosting | Vercel |
| CI/CD | GitHub Actions |

---

## Live Application

**Website:** https://scam-nomore.vercel.app/

**GitHub Repository:** https://github.com/bookmyticket2009-web/scam-nomore

## Platform Downloads

Visit the official releases page:

**https://scam-nomore.vercel.app/releases**

| Platform | Package | Status |
|---|---|---|
| Windows | `.exe` | Available |
| Android | `.apk` | Available |
| Linux | `.AppImage`, `.deb` | Available |
| Chrome | Extension ZIP | Available |

**Platform notes:**

- The current Windows executable is a standalone application build, not a conventional installer.
- Android APK availability does not imply Google Play Store publication.
- Linux packages are provided for supported x86-64 Linux systems.
- The Chrome extension is distributed directly as a ZIP package. It is not currently published on the Chrome Web Store.

Only use the official releases page for published downloads.

---

## Chrome Extension Installation

The Chrome extension can be installed manually without purchasing a Chrome Web Store developer account.

1. Visit https://scam-nomore.vercel.app/releases.
2. Download the **Chrome Extension ZIP**.
3. Extract the ZIP file into a folder on your computer.
4. Open Google Chrome.
5. Visit `chrome://extensions`.
6. Enable **Developer mode**.
7. Click **Load unpacked**.
8. Select the extracted extension folder containing `manifest.json`.

The extension should now appear in your Chrome extensions list.

**Important:** Keep the extracted folder in its location. Do not delete or move it while using the manually installed extension.

---

## Installation and Local Development

### Requirements

- Node.js 20.9 or newer
- npm
- Git
- A Supabase project
- An AI provider API key

### 1. Clone the repository

```bash
git clone https://github.com/bookmyticket2009-web/scam-nomore.git
cd scam-nomore
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create your local environment file:

**Windows PowerShell**

```powershell
Copy-Item .env.example .env.local
```

Configure the required values:

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=gemini-3.5-flash
GEMINI_TIMEOUT_MS=55000

NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

For the optional NVIDIA provider, configure its API key and model according to the project's environment configuration.

**Security:** Never commit `.env.local`, API keys, passwords or private credentials to GitHub. Keep AI provider keys server-side.

### 4. Configure Supabase

1. Open your Supabase project.
2. Navigate to SQL Editor.
3. Run the complete `supabase/schema.sql` file.
4. Enable the required authentication providers.
5. Configure your application URLs and OAuth redirect URLs.
6. Verify that Row Level Security policies are enabled.

Do not disable Row Level Security to resolve permission errors.

### 5. Start the application

```bash
npm run dev
```

Open:

http://localhost:3000

---

## Production Deployment

Scam No More uses Vercel for its Next.js application.

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables.
3. Connect the Supabase project.
4. Configure the production authentication callback URLs.
5. Deploy the application.

Production URL:

https://scam-nomore.vercel.app/

The desktop application currently connects to the hosted production application. Users do not need a Vercel account or access to the Vercel dashboard.

---

## Desktop and Mobile Build System

The project uses Tauri 2 for native application packaging.

### Windows

Build the Windows application:

```powershell
npx tauri build
```

To compile without generating installers:

```powershell
npx tauri build --no-bundle
```

### Android

Initialize Android support if it has not already been initialized:

```powershell
npx tauri android init
```

Build the APK:

```powershell
npx tauri android build --apk
```

### Linux

Linux AppImage and DEB packages are built through GitHub Actions.

The Linux workflow generates:

- AppImage package
- Debian package (`.deb`)

The published packages are available from the official releases page:

https://scam-nomore.vercel.app/releases

### Chrome Extension

The Chrome extension is distributed as a ZIP package through the official releases page.

It can be installed manually using Chrome Developer mode and the **Load unpacked** option. Chrome Web Store publication is not required for this installation method.

---

## GitHub Actions

The repository uses GitHub Actions for automated checks and platform builds.

Workflows include:

- Application type-checking.
- Production build verification.
- Linux application packaging.

Workflow dependencies are managed separately from npm dependencies using the GitHub Actions workflow lockfile.

The npm dependency lockfile is `package-lock.json`.

---

## Security and Privacy

Scam No More is designed to provide security awareness and scam-risk assessment.

Important limitations:

- AI results are not guaranteed to be correct.
- Never submit passwords, OTPs, payment credentials or private authentication tokens.
- The current text-analysis pipeline does not establish the identity of a message sender.
- URL text analysis does not automatically prove that a website is safe.
- Full email-header and attachment inspection is not included in the current release.
- Detection capabilities depend on the evidence supplied and the configured AI provider.

Always verify financial requests, payment links and account-security warnings through official channels.

---

## Roadmap

Development priorities:

- [x] Next.js web application
- [x] Supabase authentication
- [x] AI-based scam analysis
- [x] Scan history and saved reports
- [x] Chrome extension
- [x] Windows executable build
- [x] Android APK build
- [x] Linux AppImage build
- [x] Linux DEB build
- [x] Chrome extension ZIP distribution
- [ ] Improved URL and redirect analysis
- [ ] Threat-intelligence integrations
- [ ] Email authentication checks (SPF, DKIM and DMARC)
- [ ] Expanded multilingual detection and evaluation

Roadmap items are not claims of completed functionality.

---

## Project Philosophy

Scams evolve constantly. Scam No More aims to make digital safety easier to understand and accessible across platforms.

**Think Before You Click. Scam No More.**

---

## Disclaimer

Scam No More is an informational security tool. It is not a replacement for professional cybersecurity investigation, antivirus software, financial institutions or official law-enforcement reporting channels.

The project does not guarantee the detection of every scam or malicious activity.
