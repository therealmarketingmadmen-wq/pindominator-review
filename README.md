# Pin Check: an honest look at PinDominator

A one-page UK affiliate review site for PinDominator, an AI Pinterest pin tool. The page is independent and the product has **not** been tested. It includes affiliate links, clearly labelled as ads, and an email sign-up for a free checklist.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Supabase.

## Setup

```bash
npm install
cp .env.local.example .env.local   # fill in values; never commit .env.local
npm run dev                         # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_AFFILIATE_URL` | Affiliate link (read only in `components/AffiliateButton.tsx`). If it's empty, the buttons show "Link coming soon". |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project for sign-ups. Never use a service-role key here. |

To set up the database, run `supabase/migrations/001_leads.sql` in the Supabase SQL editor. It creates a `leads` table where anonymous visitors can add rows but not read them (Row Level Security). Each sign-up is saved with its consent wording and a timestamp. The site only stores sign-ups; you send the checklist from your email tool, with an unsubscribe link in every email.

## Layout
- `content/facts.ts`: all copy and facts. Vendor claims are attributed ("the vendor says").
- `components/`: page sections, the affiliate button and the email form.
- `app/actions/subscribe.ts`: the server action that saves sign-ups.
- `app/privacy/page.tsx`: privacy notice template with `[FILL IN]` placeholders.

## Compliance (UK)
- **ASA/CAP:**
  - an "Ad" label sits above everything and next to every affiliate button;
  - no income or traffic promises;
  - prices are shown with "check the live checkout";
  - no testimonials, countdown timers or Pinterest branding.
- **UK GDPR/PECR:**
  - the consent box starts unticked;
  - consent wording and a timestamp are stored with each sign-up;
  - the privacy notice is linked next to the form.

This isn't legal advice.

## Before you publish
- [ ] Re-check the live checkout price and refund terms, and update `content/facts.ts` if they've changed.
- [ ] Confirm your affiliate approval and that the listed bonuses and upgrades are still offered.
- [ ] Fill in every `[FILL IN]` on `/privacy`.
- [ ] Remove `robots: { index: false }` from `app/layout.tsx` and `app/privacy/page.tsx`.
