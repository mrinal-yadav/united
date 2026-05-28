# United Support Demo

Static React site for a United-style support experience. Deploy this first to
GitHub Pages, then use the live domain to configure your Amazon Connect
communications widget allowlist.

## Local Setup

```bash
npm install
npm run dev
```

## GitHub Pages

1. Push this repo to GitHub.
2. Go to **Settings -> Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` or run the workflow manually.

The expected GitHub Pages URL is:

```text
https://mrinal-yadav.github.io/united/
```

## Later: Connect Domain Allowlist

After this first deployment, add this domain to the Amazon Connect widget
allowlist:

```text
https://mrinal-yadav.github.io
```
