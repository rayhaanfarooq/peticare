# Peticare landing page

```bash
npm install
npm run dev
```

- **Copy and claims:** `src/content/site.ts` (hero papers, job table, leash settings, questions) and `src/app/page.tsx` (headlines).
- **Colours and type:** the variables at the top of `src/app/globals.css`, fonts in `src/app/layout.tsx`.
- **Signups:** copy `.env.example` to `.env.local` and set `WAITLIST_WEBHOOK_URL`. Without it, signups print to the terminal in development and are refused in production.
