# StrumMeng Web

Marketing, privacy and support site for the StrumMeng app (Next.js, App Router, Tailwind CSS).

| Page | Use in App Store Connect |
| --- | --- |
| `/` | Marketing URL |
| `/privacy` | Privacy Policy URL |
| `/support` | Support URL |

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # check that the production build passes
```

## Where to change things

- `lib/site.ts`: email, App Store link (`appStoreUrl`), privacy "last updated" date.
- `app/page.tsx`: home page.
- `app/privacy/page.tsx`: privacy policy. Update it if the app starts collecting data.
- `app/support/page.tsx`: FAQ.
- `public/images/`: screenshots and artwork exported from the app.

## Deploy (Vercel)

1. Push this folder to a GitHub repo.
2. On vercel.com: **Add New → Project → Import** the repo. Keep the default settings and click **Deploy**.
3. Every push to the main branch redeploys automatically.
