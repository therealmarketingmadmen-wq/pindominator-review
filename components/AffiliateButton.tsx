import { AdBadge } from "./AdBadge";

// The only place the affiliate link is read. It comes from the environment; never hard-code it.
function getAffiliateUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_AFFILIATE_URL;
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function AffiliateButton({ label = "See PinDominator on the vendor's site" }: { label?: string }) {
  const href = getAffiliateUrl();

  return (
    <div className="flex flex-wrap items-center gap-3">
      {href ? (
        <a
          href={href}
          rel="sponsored nofollow noopener noreferrer"
          target="_blank"
          className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal-800 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-teal-900 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          {label}
          <span className="sr-only"> (affiliate link, advert, opens in a new tab)</span>
        </a>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-lg bg-slate-300 px-6 py-3 text-base font-semibold text-slate-700"
        >
          Link coming soon
        </span>
      )}
      <AdBadge text="Ad · affiliate link" />
    </div>
  );
}
