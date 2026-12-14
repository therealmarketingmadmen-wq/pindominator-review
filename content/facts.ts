// Every fact on the site comes from the private research brief (researched 13–14 Dec 2026).
// Keep vendor claims attributed ("the vendor says"). Do not add facts that are not in the brief.

export const RESEARCH_DATE = "13–14 December 2026";

export const SITE = {
  name: "Pin Check",
  tagline: "an honest look at PinDominator",
};

export const DISCLOSURE =
  "This page contains affiliate links. If you buy through them I may earn a commission at no extra cost to you.";

export const PRICE_CAVEAT =
  "From $37 a year after a $1 trial, per the vendor. Prices differ between sources, so check the live checkout before you pay.";

export const benefits = [
  {
    title: "One keyword in, a batch of pins out",
    body: "The vendor says you type one keyword and it generates dozens of Pinterest image pins and video pins.",
  },
  {
    title: "SEO-written titles and descriptions",
    body: "The vendor says every pin comes with an SEO-written title and description.",
  },
  {
    title: "Starter pins with no API key",
    body: "The vendor says your first 25 image pins (Starter) or 75 (Pro) are generated with no setup and no API key.",
  },
  {
    title: "Pinterest-ready CSV export",
    body: "The vendor says the bulk CSV export works with Pinterest's own bulk-creation tool.",
  },
  {
    title: "Campaign Builder",
    body: "The vendor says you enter a topic, an audience and a goal, and get a full pin series back.",
  },
  {
    title: "Five listed bonuses",
    body: "The vendor lists five free bonuses (pin-hook templates, a keyword research companion, a niche keyword seed vault, a Pinterest quickstart blueprint and multi-social scheduling) and values them at “$245+”. That figure is the vendor's own.",
  },
];

export const steps = [
  {
    title: "Type a keyword",
    body: "You pick a keyword for your niche. Choosing good keywords is still your job.",
  },
  {
    title: "Generate pins",
    body: "The vendor says the tool creates image and video pins with titles and descriptions. Beyond the starter pins, you connect your own AI provider key and pay that provider.",
  },
  {
    title: "Export and upload",
    body: "The vendor says you export a Pinterest-ready CSV and bulk-upload it with Pinterest's own bulk-creation tool, or use a free scheduling bonus (Zernio or Buffer) to auto-post instead.",
  },
];

export const pros = [
  "Aimed at people who don't want to design every pin by hand (our reading of the sales page).",
  "Makes both image pins and video pins, according to the vendor.",
  "The vendor says the CSV export works with Pinterest's own bulk-creation tool.",
  "Starter pins (25 or 75) need no API key, per the vendor, so you can try it before paying any AI provider.",
  "The vendor is upfront that there is “no get-rich-quick button”.",
];

export const cons = [
  "We have not bought or tested it. Everything here is based on the vendor's sales page and public offer data.",
  "Prices do not match between sources: the sales page and the WarriorPlus offer data show different figures.",
  "The vendor says that after the starter pins you pay your own AI provider, at “cents per image pin”, and that video costs more.",
  "Creating pins is not the same as getting clicks. More pins does not mean more traffic.",
  "The FAQ says “no upsells” but the same page lists two optional upgrades (Pin Agent and an advanced video add-on).",
  "Pinterest's rules on automation and spam can change. Read Pinterest's current terms before bulk-posting.",
];

export const priceRows = [
  {
    where: "Vendor sales page",
    what: "$1 for a 7-day trial, then Starter $37 a year or Pro $67 a year.",
    checked: "Checked 14 Dec 2026",
  },
  {
    where: "WarriorPlus offer data",
    what: "Starter $47 and Pro $97.",
    checked: "Checked 13 Dec 2026",
  },
  {
    where: "Upgrades",
    what: "The sales page FAQ says “no upsells” but also lists two optional upgrades: Pin Agent and an advanced video add-on. Other sites list more upsells; we could not confirm them.",
    checked: "Sales page checked; other lists unconfirmed",
  },
  {
    where: "Running costs",
    what: "The vendor says that beyond the starter pins you connect your own AI provider key and pay that provider directly, at “cents per image pin”; video costs more.",
    checked: "Vendor claim",
  },
];

export const faqs = [
  {
    q: "Do I need design skills?",
    a: "The vendor says no: the tool designs the image and video pins for you from a keyword. You still choose the keywords and decide what to publish.",
  },
  {
    q: "What does it really cost?",
    a: "The vendor's sales page shows a $1 seven-day trial, then $37 a year (Starter) or $67 a year (Pro). The WarriorPlus offer data shows $47 and $97. The vendor says that after the starter pins you also pay your own AI provider. Because the sources disagree, check the live checkout before you pay.",
  },
  {
    q: "Is it guaranteed traffic?",
    a: "No. It is a content-creation tool, not a traffic guarantee. The vendor's own page says there is “no get-rich-quick button. You still pick keywords and hit publish.” Creating pins and getting clicks are different things, and results vary.",
  },
  {
    q: "How do pins get onto Pinterest?",
    a: "The vendor says you export a Pinterest-ready CSV and bulk-upload it with Pinterest's own bulk-creation tool, or use the free Zernio or Buffer scheduling bonus to auto-post. Check Pinterest's current rules on automation and spam first.",
  },
  {
    q: "What if I want a refund?",
    a: "The vendor says there is a 14-day money-back guarantee. Some other review sites mention 30 days, which we could not confirm. Read the refund terms on the live checkout before you buy.",
  },
  {
    q: "Is this site official?",
    a: "No. This is an independent review site. It is not affiliated with or endorsed by Pinterest or the vendor (Benjamin Hübner / IM Dominator). PinDominator itself is not affiliated with Pinterest either; the vendor's own footer says so.",
  },
  {
    q: "Have you tested PinDominator?",
    a: "No. We have not bought or tested the software. This page sums up the vendor's sales page and public offer data, with vendor claims labelled as such.",
  },
];

// Product images are the vendor's own promo assets (see public/images/SOURCES.md). Captions say what each screen shows;
// they are promotional graphics, not our screenshots. No earnings claims.
export const IMAGE_CREDIT = "Images: PinDominator vendor promo assets";

export const HERO_IMAGE_ALT =
  "PinDominator promo graphic reading “One Keyword In. Dozens Of Pins Out.”, with two example pins: a “Launch Jacking for Beginners” infographic and a fitness pin, “Stronger. Leaner. More Confident. After 50”.";

export const screens = [
  {
    key: "dashboard",
    alt: "Vendor promo graphic of the PinDominator dashboard on a laptop, showing a side menu, counts of pins and videos generated, a row of recent pins and an example SEO title and description, above the steps add keyword, generate pins, export batch.",
    caption: "The dashboard: a menu, counts of pins and videos made, and your recent pins, with the vendor's three steps underneath.",
  },
  {
    key: "generate",
    alt: "Vendor promo graphic of PinDominator's Generate Pins screen on a laptop. The keyword “minimalist home office ideas” has produced a grid of home-office image pins and video pins, with an example SEO title and SEO description beside it.",
    caption: "The Generate Pins screen: type one keyword and it fills a grid of image and video pins, plus an SEO title and description.",
  },
  {
    key: "batch",
    alt: "Vendor promo graphic of PinDominator's finished pin batch for the keyword “minimalist home office ideas”: 12 image pins, 6 video pins and 12 SEO copies, with a Download All button.",
    caption: "A finished pin batch: image pins, video pins and SEO copy for one keyword, ready to download together.",
  },
] as const;
