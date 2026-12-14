import Link from "next/link";

// The only place the opt-in link is read. It comes from the environment; never hard-code it.
function getOptinUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_OPTIN_URL;
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function EmailCapture() {
  const href = getOptinUrl();

  return (
    <section aria-labelledby="checklist" className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h2 id="checklist" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Free Pinterest pin checklist
        </h2>
        <p className="mt-3 text-slate-700">
          Sign up on our Systeme.io page and we&apos;ll email you the free Pinterest pin checklist. You can unsubscribe any time.
        </p>

        <div className="mt-6">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-slate-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              Get the free Pinterest pin checklist
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex min-h-12 cursor-not-allowed items-center justify-center rounded-lg bg-slate-300 px-6 py-3 text-base font-semibold text-slate-700"
            >
              Checklist sign-up coming soon
            </span>
          )}
        </div>

        <p className="mt-4 text-sm text-slate-600">
          The sign-up page is run by Systeme.io. See our{" "}
          <Link href="/privacy" className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950">
            privacy notice
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
