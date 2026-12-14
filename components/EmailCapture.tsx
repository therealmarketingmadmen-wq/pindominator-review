"use client";

import Link from "next/link";
import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions/subscribe";
import { CONSENT_TEXT } from "@/content/facts";

const initialState: SubscribeState = { status: "idle", message: "" };

export function EmailCapture() {
  const [state, formAction, pending] = useActionState(subscribe, initialState);

  return (
    <section aria-labelledby="checklist" className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-14">
        <h2 id="checklist" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Get the free Pinterest pin checklist
        </h2>
        <p className="mt-3 text-slate-700">
          Leave your email and tick the box, and we&apos;ll email you the free Pinterest pin checklist. You can unsubscribe any time.
        </p>

        {state.status === "success" ? (
          <p role="status" className="mt-6 rounded-lg border border-emerald-300 bg-emerald-50 p-4 font-medium text-emerald-950">
            {state.message}
          </p>
        ) : (
          <form action={formAction} className="mt-6 space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <div>
              <label htmlFor="email" className="block font-semibold text-slate-900">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                aria-describedby={state.status === "error" ? "form-message" : undefined}
                className="mt-2 block w-full rounded-lg border border-slate-400 px-4 py-3 text-base text-slate-900 placeholder:text-slate-500 focus-visible:border-teal-800 focus-visible:outline-3 focus-visible:outline-amber-500"
                placeholder="you@example.com"
              />
            </div>

            {/* Honeypot: hidden from people and assistive tech. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="flex items-start gap-3">
              {/* Unticked by default (PECR / UK GDPR). */}
              <input
                id="consent"
                name="consent"
                type="checkbox"
                value="yes"
                required
                className="mt-1 h-5 w-5 shrink-0 rounded border-slate-400 accent-teal-800 focus-visible:outline-3 focus-visible:outline-amber-500"
              />
              <label htmlFor="consent" className="text-slate-800">
                {CONSENT_TEXT}
              </label>
            </div>

            <p className="text-sm text-slate-600">
              We store your email, your consent and the time you signed up. See our{" "}
              <Link href="/privacy" className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950">
                privacy notice
              </Link>
              .
            </p>

            <button
              type="submit"
              disabled={pending}
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-amber-500 disabled:cursor-wait disabled:opacity-70"
            >
              {pending ? "Sending…" : "Send me the checklist"}
            </button>

            <p id="form-message" aria-live="polite" className={state.status === "error" ? "font-medium text-rose-800" : "sr-only"}>
              {state.status === "error" ? state.message : ""}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
