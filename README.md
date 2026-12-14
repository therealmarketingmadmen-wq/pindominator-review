# Pin Check: an honest look at PinDominator

A one-page UK affiliate review site for PinDominator, an AI Pinterest pin tool. The page is independent and the product has **not** been tested. It includes affiliate links, clearly labelled as ads, and an email sign-up for a free checklist.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS. Email sign-ups are handled by a free Systeme.io opt-in page.

## Setup

```bash
npm install
cp .env.local.example .env.local   # fill in values; never commit .env.local
npm run dev                         # http://localhost:3000
```

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_AFFILIATE_URL` | Affiliate link (read only in `components/AffiliateButton.tsx`). If it's empty, the buttons show "Link coming soon". |
| `NEXT_PUBLIC_OPTIN_URL` | Systeme.io opt-in page for the free checklist (read only in `components/EmailCapture.tsx`). The button opens it in a new tab. If it's empty, the button shows "Checklist sign-up coming soon". |

`NEXT_PUBLIC_*` values are built into the page, so redeploy after changing them on Vercel.

The site stores no personal data. Systeme.io collects the email and consent on its opt-in page, stores the sign-ups and sends the checklist, with an unsubscribe link in every email. Set up the consent wording, double opt-in and checklist delivery in Systeme.io.

## Layout
- `content/facts.ts`: all copy and facts. Vendor claims are attributed ("the vendor says").
- `components/`: page sections, the affiliate button and the checklist opt-in button.
- `public/images/`: the vendor's promo graphics used in the hero and the "What PinDominator looks like" section. Where each one came from is in `docs/image-sources.md` (kept out of `public/` so it isn't served). Captions and alt text live in `content/facts.ts`.
- `app/privacy/page.tsx`: privacy notice template with `[FILL IN]` placeholders.

## Compliance (UK)
- **ASA/CAP:**
  - an "Ad" label sits above everything and next to every affiliate button;
  - no income or traffic promises;
  - prices are shown with "check the live checkout";
  - no testimonials or countdown timers, and no Pinterest branding in the site's own design (some vendor promo images show Pinterest logos);
  - product images are labelled as the vendor's promo graphics and credited.
- **UK GDPR/PECR:**
  - sign-ups happen on the Systeme.io opt-in page, which records consent;
  - make sure that page uses an unticked consent box and links to your privacy notice;
  - the privacy notice is linked next to the opt-in button and names Systeme.io.

This isn't legal advice.

## Before you publish
- [ ] Re-check the live checkout price and refund terms, and update `content/facts.ts` if they've changed.
- [ ] Confirm your affiliate approval and that the listed bonuses and upgrades are still offered.
- [ ] Fill in every `[FILL IN]` on `/privacy`.
- [ ] Remove `robots: { index: false }` from `app/layout.tsx` and `app/privacy/page.tsx`.
