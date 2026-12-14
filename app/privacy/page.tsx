import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy notice · Pin Check",
  robots: { index: false, follow: false },
};

// TEMPLATE: replace every [FILL IN] before launch. This is not legal advice.
function Fill({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-yellow-200 px-1 text-slate-900">[FILL IN: {children}]</mark>;
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-800">
      <p>
        <Link href="/" className="font-semibold text-teal-800 underline underline-offset-2 focus-visible:outline-3 focus-visible:outline-amber-500">
          ← Back to Pin Check
        </Link>
      </p>
      <h1 className="mt-6 text-3xl font-bold text-slate-900">Privacy notice</h1>
      <p className="mt-2 text-sm text-slate-600">Last updated: <Fill>date</Fill></p>

      <div className="mt-8 space-y-8 leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        <section>
          <h2>Who we are</h2>
          <p className="mt-2">
            This site (&ldquo;Pin Check&rdquo;) is run by <Fill>your name or business name and address</Fill>. We are the data
            controller for the personal data described here. Contact: <Fill>contact email</Fill>.
          </p>
        </section>

        <section>
          <h2>What we collect</h2>
          <p className="mt-2">
            This site does not collect your email address itself. Sign-ups for the free checklist are handled by Systeme.io on a separate
            sign-up page. If you sign up there, Systeme.io collects for us:
          </p>
          <ul>
            <li>your email address;</li>
            <li>a record that you agreed to receive the checklist by email, and when you signed up.</li>
          </ul>
          <p className="mt-2">This site does not use analytics or advertising cookies.</p>
        </section>

        <section>
          <h2>Why we use it, and our legal basis</h2>
          <p className="mt-2">
            We use your email address only to send you the free Pinterest pin checklist, which is what you agreed to. If we ever
            want to send you anything else, we will ask for your consent separately first. Our legal basis is your consent (UK GDPR Article 6(1)(a)), and we only email people who
            agreed on the sign-up page (PECR). We keep the consent record to show that you agreed.
          </p>
        </section>

        <section>
          <h2>Who we share it with</h2>
          <p className="mt-2">
            Email sign-ups are handled by Systeme.io, which collects and stores sign-ups and sends our emails on our behalf as our
            data processor. Systeme.io has its own privacy policy. <Fill>state where Systeme.io stores data and any international
            transfer safeguards</Fill>. We do not sell your data. The affiliate links on this site go to the vendor&apos;s site, which has its own
            privacy policy.
          </p>
        </section>

        <section>
          <h2>How long we keep it</h2>
          <p className="mt-2">
            We keep your email until you unsubscribe, then delete it within <Fill>period</Fill>. We may keep a minimal record that you
            unsubscribed so we don&apos;t email you again.
          </p>
        </section>

        <section>
          <h2>Unsubscribing and your rights</h2>
          <p className="mt-2">
            Every email we send has an unsubscribe link. You can also withdraw consent at any time by emailing <Fill>contact email</Fill>.
            You have the right to access, correct, delete or restrict the use of your data, to object, and to data portability.
          </p>
          <p className="mt-2">
            If you&apos;re unhappy with how we handle your data, you can complain to the Information Commissioner&apos;s Office (ICO) at
            ico.org.uk or on 0303 123 1113.
          </p>
        </section>
      </div>
    </main>
  );
}
