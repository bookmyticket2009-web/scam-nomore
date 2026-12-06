# Contributing

Thanks for helping improve Scam No More.

## Before opening a pull request

1. Open an issue first for large changes so the scope can be discussed.
2. Keep API keys, OAuth secrets, access tokens, database credentials, and real user data out of commits and screenshots.
3. Keep detection explanations evidence-based. Do not label content definitively malicious or safe without verifiable evidence.
4. Include or update tests for behavior changes.
5. Run the checks below and describe their results in the pull request.

## Local checks

```bash
npm install
npx tsc --noEmit
npm run build
```

The build needs valid environment configuration. Use `.env.example` as a template and never commit your local `.env.local`.

## Pull requests

Describe the problem, the change, how it was tested, and any known limitations. For UI changes, include screenshots without personal or secret information.
