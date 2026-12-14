import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pin Check: an honest look at PinDominator",
  description:
    "An independent, untested review of PinDominator: what the vendor says it does, honest pros and cons, and price notes. Contains affiliate links.",
  // Kept out of search engines until the section 10 checks are done. Remove before launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#134e4a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-full bg-white text-slate-900">{children}</body>
    </html>
  );
}
