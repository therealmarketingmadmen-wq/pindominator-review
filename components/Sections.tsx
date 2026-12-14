import Image from "next/image";
import Link from "next/link";
import heroImage from "@/public/images/pindominator-hero-mockup.jpg";
import dashboardImage from "@/public/images/pindominator-dashboard.webp";
import generateImage from "@/public/images/pindominator-laptop-generate-pins.webp";
import batchImage from "@/public/images/pindominator-pin-batch-ui.webp";
import { AffiliateButton } from "./AffiliateButton";
import {
  DISCLOSURE,
  HERO_IMAGE_ALT,
  IMAGE_CREDIT,
  PRICE_CAVEAT,
  RESEARCH_DATE,
  benefits,
  cons,
  faqs,
  priceRows,
  pros,
  screens,
  steps,
} from "@/content/facts";

const screenImages = { dashboard: dashboardImage, generate: generateImage, batch: batchImage };

function SectionHeading({ id, eyebrow, children }: { id: string; eyebrow?: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-teal-800">{eyebrow}</p>}
      <h2 id={id} className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

export function DisclosureBar() {
  return (
    <div role="note" aria-label="Advertising disclosure" className="bg-amber-100 text-amber-950 border-b border-amber-300">
      <p className="mx-auto max-w-5xl px-4 py-2 text-sm leading-snug">
        <strong className="mr-1 rounded bg-amber-950 px-1.5 py-0.5 text-xs font-bold uppercase text-amber-50">Ad</strong>
        <span className="font-semibold">· </span>
        {DISCLOSURE}
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <header className="bg-gradient-to-b from-teal-50 to-white">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 pb-14 pt-10 sm:pt-16 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-semibold text-teal-800">Pin Check · an honest look at PinDominator</p>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-4xl xl:text-5xl">
            Can one keyword really become a batch of Pinterest pins?
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-700">
            An independent look, not the vendor&apos;s page. The vendor says PinDominator turns one keyword into image and video pins
            with SEO-written titles, ready to bulk-upload. Here is what that means, what it costs, and what it won&apos;t do.
          </p>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            We have not bought or tested PinDominator. Facts researched {RESEARCH_DATE}; prices can change.
          </p>
          <div className="mt-8">
            <AffiliateButton />
          </div>
        </div>
        <figure>
          <Image
            src={heroImage}
            alt={HERO_IMAGE_ALT}
            sizes="(min-width: 1024px) 480px, (min-width: 640px) 608px, 100vw"
            preload
            fetchPriority="high"
            placeholder="blur"
            className="h-auto w-full rounded-xl shadow-md ring-1 ring-slate-200"
          />
          <figcaption className="mt-2 text-sm text-slate-600">The vendor&apos;s own promo graphic.</figcaption>
        </figure>
      </div>
    </header>
  );
}

export function Benefits() {
  return (
    <section aria-labelledby="benefits" className="mx-auto max-w-5xl px-4 py-14">
      <SectionHeading id="benefits" eyebrow="Vendor claims">
        What the vendor says it does
      </SectionHeading>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <li key={b.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{b.title}</h3>
            <p className="mt-2 text-slate-700">{b.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section aria-labelledby="how" className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-14">
        <SectionHeading id="how" eyebrow="Three steps">
          How it works
        </SectionHeading>
        <ol className="grid gap-4 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-800 font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-slate-700">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Screens() {
  return (
    <section aria-labelledby="screens" className="mx-auto max-w-5xl px-4 py-14">
      <SectionHeading id="screens" eyebrow="Vendor images">
        What PinDominator looks like
      </SectionHeading>
      <p className="-mt-4 mb-8 max-w-3xl text-slate-700">
        These are the vendor&apos;s own promotional graphics, not our screenshots. We haven&apos;t tested PinDominator, so treat them
        as the vendor&apos;s picture of the app.
      </p>
      <ul className="mx-auto grid max-w-sm gap-8 md:max-w-none md:grid-cols-3 md:gap-6">
        {screens.map((s) => (
          <li key={s.key}>
            <figure>
              <Image
                src={screenImages[s.key]}
                alt={s.alt}
                sizes="(min-width: 1024px) 315px, (min-width: 768px) 31vw, 384px"
                placeholder="blur"
                className="h-auto w-full rounded-xl shadow-sm ring-1 ring-slate-200"
              />
              <figcaption className="mt-3 text-slate-700">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-slate-600">{IMAGE_CREDIT}</p>
    </section>
  );
}

export function ProsCons() {
  return (
    <section aria-labelledby="pros-cons" className="mx-auto max-w-5xl px-4 py-14">
      <SectionHeading id="pros-cons" eyebrow="Honest verdict">
        Pros and cons
      </SectionHeading>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <h3 className="text-xl font-semibold text-emerald-950">Pros</h3>
          <ul className="mt-4 space-y-3">
            {pros.map((p) => (
              <li key={p} className="flex gap-3 text-slate-800">
                <span aria-hidden="true" className="font-bold text-emerald-800">+</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6">
          <h3 className="text-xl font-semibold text-rose-950">Cons</h3>
          <ul className="mt-4 space-y-3">
            {cons.map((c) => (
              <li key={c} className="flex gap-3 text-slate-800">
                <span aria-hidden="true" className="font-bold text-rose-800">&minus;</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function PriceNotes() {
  return (
    <section aria-labelledby="price" className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-14">
        <SectionHeading id="price" eyebrow="Check the funnel">
          Price notes
        </SectionHeading>
        <p className="mb-6 max-w-3xl text-slate-700">
          The price on the vendor&apos;s sales page does not match the price in the WarriorPlus offer data, so we can&apos;t give you
          one price as fact. <strong>Check the live checkout before you pay.</strong> Prices are in US dollars and can change.
        </p>
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">Where PinDominator prices come from and what each source shows</caption>
            <thead className="bg-slate-100 text-slate-900">
              <tr>
                <th scope="col" className="p-4 font-semibold">Source</th>
                <th scope="col" className="p-4 font-semibold">What it shows</th>
                <th scope="col" className="p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {priceRows.map((r) => (
                <tr key={r.where} className="align-top">
                  <th scope="row" className="p-4 font-semibold text-slate-900">{r.where}</th>
                  <td className="p-4 text-slate-700">{r.what}</td>
                  <td className="p-4 text-slate-600">{r.checked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-3xl text-slate-700">
          <strong>Refunds:</strong> the vendor says 14 days. Some other review sites mention 30 days, which we could not confirm.
          The refund terms on the live checkout are the ones that count.
        </p>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section aria-labelledby="faq" className="mx-auto max-w-3xl px-4 py-14">
      <SectionHeading id="faq" eyebrow="Questions">
        FAQ
      </SectionHeading>
      <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded text-lg font-semibold text-slate-900 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-amber-500">
              {f.q}
              <span aria-hidden="true" className="text-2xl leading-none text-teal-800 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-slate-700">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section aria-labelledby="final" className="bg-teal-950 text-white">
      <div className="mx-auto max-w-5xl px-4 py-14">
        <h2 id="final" className="text-2xl font-bold sm:text-3xl">Want to see it for yourself?</h2>
        <p className="mt-3 max-w-2xl text-teal-50">
          Read the vendor&apos;s page and the live checkout terms, then decide. It is a content-creation tool, not a traffic
          guarantee.
        </p>
        <div className="mt-6 [&_a]:bg-white [&_a]:text-teal-950 [&_a:hover]:bg-teal-50">
          <AffiliateButton label="Check PinDominator's live price" />
        </div>
        <p className="mt-4 max-w-2xl text-sm text-teal-100">{PRICE_CAVEAT}</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl space-y-3 px-4 py-10 text-sm text-slate-700">
        <p>
          <strong>Ad disclosure:</strong> {DISCLOSURE}
        </p>
        <p>Not affiliated with or endorsed by Pinterest or the vendor.</p>
        <p>
          No income or traffic claims are made on this page. Results vary, and nothing here is typical or guaranteed. We have not
          bought or tested PinDominator.
        </p>
        <p>
          <Link href="/privacy" className="font-semibold text-teal-800 underline underline-offset-2 hover:text-teal-950 focus-visible:outline-3 focus-visible:outline-amber-500">
            Privacy notice
          </Link>
        </p>
      </div>
    </footer>
  );
}
