import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function categoryLabel(cat: CategoryId, m: Messages): string {
  if (cat === "sales-engagement") return m.catEngagement;
  if (cat === "cold-email-infra") return m.catColdEmail;
  if (cat === "lead-enrichment") return m.catEnrichment;
  if (cat === "conversation-intel") return m.catConvIntel;
  return m.catIntent;
}

export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}

export function unitLabel(unit: RateCard["unit"] | "oss" | "quote", m: Messages): string {
  if (unit === "per_seat") return m.unitPerSeat;
  if (unit === "per_mailbox") return m.unitPerMailbox;
  if (unit === "flat_tier") return m.unitFlatTier;
  if (unit === "oss") return m.modelOss;
  return m.unitQuote;
}
