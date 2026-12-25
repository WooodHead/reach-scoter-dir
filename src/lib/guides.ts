import type { SiteLocale } from "./i18n-prefix-seo";

export interface GuideDoc {
  slug: string;
  title: string;
  subtitle?: string;
  publishedDate: string;
  disclaimer?: string;
  sections: Array<{
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
    table?: { headers: string[]; rows: string[][] };
  }>;
  faqs?: Array<{ q: string; a: string }>;
  sources?: Array<{ label: string; url: string }>;
}

const guideLoaders: Record<string, () => Promise<GuideDoc>> = {
  "sales-engagement-and-sequencing-pricing-2026:en": () => import("../data/guides/sales-engagement-and-sequencing-pricing-2026.en.json").then((m) => m.default as GuideDoc),
  "sales-engagement-and-sequencing-pricing-2026:zh": () => import("../data/guides/sales-engagement-and-sequencing-pricing-2026.zh.json").then((m) => m.default as GuideDoc),
  "cold-email-warmup-and-inbox-costs-2026:en": () => import("../data/guides/cold-email-warmup-and-inbox-costs-2026.en.json").then((m) => m.default as GuideDoc),
  "cold-email-warmup-and-inbox-costs-2026:zh": () => import("../data/guides/cold-email-warmup-and-inbox-costs-2026.zh.json").then((m) => m.default as GuideDoc),
  "enrichment-credits-and-call-intel-pricing-2026:en": () => import("../data/guides/enrichment-credits-and-call-intel-pricing-2026.en.json").then((m) => m.default as GuideDoc),
  "enrichment-credits-and-call-intel-pricing-2026:zh": () => import("../data/guides/enrichment-credits-and-call-intel-pricing-2026.zh.json").then((m) => m.default as GuideDoc),
  "open-source-outbound-and-transcription-audit-2026:en": () => import("../data/guides/open-source-outbound-and-transcription-audit-2026.en.json").then((m) => m.default as GuideDoc),
  "open-source-outbound-and-transcription-audit-2026:zh": () => import("../data/guides/open-source-outbound-and-transcription-audit-2026.zh.json").then((m) => m.default as GuideDoc),
};

export async function loadGuideDoc(slug: string, locale: SiteLocale): Promise<GuideDoc | null> {
  const isZh = locale === "zh" || locale === "zh-tw";
  const loader = guideLoaders[`${slug}:${isZh ? "zh" : "en"}`] || guideLoaders[`${slug}:en`];
  if (!loader) return null;
  try { return await loader(); } catch { return null; }
}
