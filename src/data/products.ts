/**
 * Product portfolio data.
 *
 * v1 ships with an empty public list — products are not yet live.
 * When ready, append a Product object and add assets under:
 *   public/products/{slug}/icon.webp
 *   public/products/{slug}/screenshots/...
 *
 * Status meanings:
 * - building        Active development; not publicly available
 * - launching_soon  Near release; detail page OK, no store CTA yet
 * - available       Public — requires a real primaryAction.href
 * - retired         No longer offered
 *
 * Example entry (do not publish until accurate):
 *
 * {
 *   slug: "example-app",
 *   name: "Example App",
 *   tagline: "One-line benefit for the user.",
 *   description: "A short paragraph explaining what the product does.",
 *   category: "Productivity",
 *   status: "launching_soon",
 *   icon: "/products/example-app/icon.webp",
 *   screenshots: ["/products/example-app/screenshots/home.webp"],
 *   platforms: ["Android"],
 *   problem: "The pain this product solves.",
 *   steps: [
 *     { title: "Step one", body: "What the user does first." },
 *     { title: "Step two", body: "What happens next." },
 *   ],
 *   features: [
 *     { title: "Feature", body: "Why it matters." },
 *   ],
 *   privacyNotes: "How this product handles data.",
 *   faqs: [{ q: "Useful question?", a: "Clear answer." }],
 *   primaryAction: { label: "Download", href: "https://play.google.com/...", external: true },
 *   accentColor: "#2DD4BF",
 *   seo: { title: "Example App — Visify Apps", description: "..." },
 * }
 */

export type ProductStatus =
  | "building"
  | "launching_soon"
  | "available"
  | "retired";

export type ProductAction = {
  label: string;
  href: string;
  external?: boolean;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: ProductStatus;
  icon?: string;
  screenshots?: string[];
  primaryAction?: ProductAction;
  platforms?: string[];
  problem?: string;
  steps?: { title: string; body: string }[];
  features?: { title: string; body: string }[];
  privacyNotes?: string;
  faqs?: { q: string; a: string }[];
  /** Optional per-product accent (hex); company chrome still applies */
  accentColor?: string;
  seo?: { title?: string; description?: string };
};

export const statusLabels: Record<ProductStatus, string> = {
  building: "Building",
  launching_soon: "Launching soon",
  available: "Available",
  retired: "Retired",
};

export const statusDescriptions: Record<ProductStatus, string> = {
  building: "Active development — not publicly available yet.",
  launching_soon: "Near release — details may appear before download links.",
  available: "Publicly available with a download or launch link.",
  retired: "No longer offered.",
};

/**
 * Public product entries. Keep empty until a product is ready to list honestly.
 * Do not add unpublished app names as if they were shipped products.
 * When Play goes live: set status to "available" and a real primaryAction.href.
 */
export const products: Product[] = [
  {
    slug: "toward",
    name: "Toward",
    tagline: "Interview tracker — see what’s stuck, act on what’s next.",
    description:
      "Offline-first application and round tracker for freshers and early-career job seekers. Log companies, rounds, and resume versions. Home shows what needs you.",
    category: "Productivity",
    status: "launching_soon",
    platforms: ["Android"],
    problem:
      "Job seekers lose track of silent applications, past-due rounds, and which resume they sent.",
    steps: [
      {
        title: "Log applications",
        body: "Add company + role as you apply. Stamp the resume version you used.",
      },
      {
        title: "Track rounds",
        body: "Assessment → technical → manager — update pass or fail when done.",
      },
      {
        title: "Act on Home",
        body: "Needs you, coming up, and grind buckets keep the next step obvious.",
      },
    ],
    features: [
      {
        title: "Offline-first",
        body: "Chase data lives on your phone. Cloud backup is optional.",
      },
      {
        title: "Resume library",
        body: "Version labels and on-device files — preview, download, or share.",
      },
      {
        title: "Insights + PDF",
        body: "Where they stand, plus an exportable interview summary.",
      },
    ],
    privacyNotes:
      "Local-first. Optional Firebase backup stores metadata only (not resume file bytes). Ads via Google AdMob.",
    faqs: [
      {
        q: "Do I need an account?",
        a: "No. Sign-in is only for optional cloud backup.",
      },
      {
        q: "Are resume PDFs uploaded?",
        a: "No. Only resume labels/metadata can sync; file bytes stay on-device.",
      },
    ],
    accentColor: "#2B6A7A",
    seo: {
      title: "Toward — Interview Tracker · Visify Apps",
      description:
        "Offline-first interview and application tracker by Visify Apps.",
    },
  },
  {
    slug: "ratedesk",
    name: "RateDesk",
    tagline: "Fuel & gold rates for your city — widgets, tank math, jewellery estimate.",
    description:
      "RateDesk is a decision desk for two daily anxieties: fuel and gold. Spot, List, Report, and Drive home-screen widgets keep city rates in view. Open the app for today deltas, tank calculator, and a jewellery real-bill estimate — estimates only, not advice.",
    category: "Finance",
    status: "launching_soon",
    icon: "/products/ratedesk/icon.svg",
    platforms: ["Android"],
    problem:
      "Petrol and gold move every day, but checking multiple sites and apps breaks the morning rhythm. People need city rates, a quick tank check, and a jewellery estimate without noise or fake CNG/EV inventing.",
    steps: [
      {
        title: "Pick your city",
        body: "Choose once (or detect roughly by GPS). Preferences stay on your phone.",
      },
      {
        title: "Glance Today",
        body: "Petrol, diesel, 22K/24K gold and silver with since-yesterday and since-Monday deltas, plus a short morning note.",
      },
      {
        title: "Add a widget",
        body: "Spot, List, Report, or Drive — rates on the home screen with source and timestamp.",
      },
    ],
    features: [
      {
        title: "Home-screen widgets",
        body: "Spot (one rate), List (up to four), Report (move + note), Drive (petrol + tank + commute).",
      },
      {
        title: "Personal math",
        body: "Full-tank calculator and jewellery estimate (weight × rate + making% + GST) — on-device only.",
      },
      {
        title: "Trust chrome",
        body: "Every screen and widget shows source + timestamp. Stale data is labelled. No invented CNG or EV rates.",
      },
      {
        title: "Alerts you control",
        body: "Petrol ceiling and gold daily-move thresholds, plus an optional morning rates note.",
      },
    ],
    privacyNotes:
      "No account. City, calculators, and alerts stay on-device. Optional one-shot GPS for city suggest. Rates are read from Visify Firestore; ads via Google AdMob.",
    faqs: [
      {
        q: "Is this financial or jewellery advice?",
        a: "No. Rates and calculators are informational estimates only.",
      },
      {
        q: "Do I need an account?",
        a: "No. RateDesk works without login.",
      },
      {
        q: "Where do rates come from?",
        a: "Published desk snapshots from Visify Apps infrastructure. The phone only reads those documents — it does not call third-party rate APIs directly.",
      },
      {
        q: "Privacy & terms?",
        a: "See https://visify-apps.github.io/privacy/ratedesk and https://visify-apps.github.io/terms/ratedesk",
      },
    ],
    accentColor: "#0F4C3A",
    seo: {
      title: "RateDesk — Fuel & Gold Rates | Visify Apps",
      description:
        "City fuel and gold rates with home-screen widgets, tank math, and jewellery estimates. By Visify Apps.",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getListedProducts(): Product[] {
  return products.filter((p) => p.status !== "retired");
}

/** Only available products with a real action href get Download/Open CTAs */
export function canShowPrimaryAction(product: Product): boolean {
  return (
    product.status === "available" &&
    Boolean(product.primaryAction?.href) &&
    product.primaryAction!.href !== "#"
  );
}
