# Security policy

## Reporting a vulnerability

Please report it privately through GitHub: on this repository's **Security** tab, choose **Report a vulnerability**. Don't open a public issue for a security problem.

I aim to acknowledge reports within 7 days.

## Supported versions

Only the latest release on `main` receives fixes.

## Design notes

- The site is static HTML with no server code, no cookies, no analytics and no third-party scripts.
- The quote form exists only when `quoteFormAction` is set, and it must be an `https://` URL.
- The sample config is fictional: 555-01xx phone number, `example.com` email, a ZIP code that doesn't exist.
- gitleaks and a sensitive-data scanner run in a pre-commit hook and in CI.
