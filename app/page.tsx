import { EmailCapture } from "@/components/EmailCapture";
import {
  Benefits,
  DisclosureBar,
  Faq,
  FinalCta,
  Footer,
  Hero,
  HowItWorks,
  PriceNotes,
  ProsCons,
  Screens,
} from "@/components/Sections";

// Section order follows section 8 of the private research brief.
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-slate-900 focus:shadow"
      >
        Skip to content
      </a>
      <DisclosureBar />
      <Hero />
      <main id="main">
        <Benefits />
        <HowItWorks />
        <Screens />
        <ProsCons />
        <PriceNotes />
        <Faq />
        <EmailCapture />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
