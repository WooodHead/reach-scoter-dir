import rawCatalog from "../data/catalog.json";

export type CategoryId =
  | "sales-engagement"
  | "cold-email-infra"
  | "lead-enrichment"
  | "conversation-intel"
  | "buyer-intent-forecasting";

export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";

export interface RateCard {
  unit: "per_seat" | "per_mailbox" | "flat_tier";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}

export interface OssInfo {
  repo: string;
  license: string;
  stars: number;
  pushedAt: string;
  archived?: boolean;
}

export interface SalesTool {
  slug: string;
  name: string;
  cat: CategoryId;
  model: PricingModel;
  desc: string;
  url: string;
  pricingUrl: string;
  rate: RateCard | null;
  oss?: OssInfo | null;
}

export interface EstimateInputs {
  seats: number;
  mailboxes: number;
  credits: number;
  cycle: BillingCycle;
}

export const CATEGORIES: CategoryId[] = [
  "sales-engagement",
  "cold-email-infra",
  "lead-enrichment",
  "conversation-intel",
  "buyer-intent-forecasting",
];

const catalogData = rawCatalog as { verifiedDate: string; items: SalesTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: SalesTool[] = catalogData.items;
export const pricedItems: SalesTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, SalesTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: SalesTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const base = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_seat") {
    return Math.round(input.seats * base * 100) / 100;
  }
  if (r.unit === "per_mailbox") {
    return Math.round(input.mailboxes * base * 100) / 100;
  }
  return Math.round(base * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}

export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items
    .filter((it) => it.rate !== null && it.model !== "oss")
    .map((it) => estimateMonthly(it, input))
    .filter((v): v is number => v !== null && v > 0)
    .sort((a, b) => a - b);
  if (vals.length < 4) return { low: 0, high: 0, sampleCount: vals.length };
  return {
    low: Math.round(vals[Math.floor(vals.length * 0.2)]),
    high: Math.round(vals[Math.floor(vals.length * 0.8)]),
    sampleCount: vals.length,
  };
}

export function logoPath(slug: string): string {
  return `/media/items/logos/${slug}.png`;
}

export function previewPath(slug: string): string {
  return `/media/items/previews/${slug}.jpg`;
}
