import type { BillingCycle } from "../lib/catalog";

export interface ComparePair {
  slug: string;
  a: string;
  b: string;
  title: string;
  focus: string;
}

export interface BudgetScenario {
  slug: string;
  title: string;
  seats: number;
  mailboxes: number;
  credits: number;
  cycle: BillingCycle;
  persona: string;
}

export interface GuideMeta {
  slug: string;
  titleEn: string;
  titleZh: string;
  summaryEn: string;
  summaryZh: string;
  publishedDate: string;
}

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "apollo-io-vs-reply-io", a: "apollo-io", b: "reply-io", title: "Apollo.io vs Reply.io", focus: "All-in-one outbound seats vs multichannel volume" },
  { slug: "apollo-io-vs-lemlist", a: "apollo-io", b: "lemlist", title: "Apollo.io vs lemlist", focus: "Credit-bundled seats vs personalized outreach" },
  { slug: "apollo-io-vs-clay-com", a: "apollo-io", b: "clay-com", title: "Apollo.io vs Clay", focus: "Per-seat database vs flat-tier waterfall credits" },
  { slug: "instantly-ai-vs-smartlead-ai", a: "instantly-ai", b: "smartlead-ai", title: "Instantly vs Smartlead", focus: "Unlimited sender accounts flat-tier math" },
  { slug: "instantly-ai-vs-lemlist", a: "instantly-ai", b: "lemlist", title: "Instantly vs lemlist", focus: "Flat sending tier vs per-seat outreach fee" },
  { slug: "mailshake-vs-yesware", a: "mailshake", b: "yesware", title: "Mailshake vs Yesware", focus: "SMB outbound seat rates and free tier" },
  { slug: "mailshake-vs-mixmax", a: "mailshake", b: "mixmax", title: "Mailshake vs Mixmax", focus: "Gmail sequencer seats vs recipient caps" },
  { slug: "quickmail-vs-saleshandy", a: "quickmail", b: "saleshandy", title: "QuickMail vs Saleshandy", focus: "Flat-tier agency cold email plans" },
  { slug: "klenty-vs-salesblink", a: "klenty", b: "salesblink", title: "Klenty vs SalesBlink", focus: "Entry flat tiers and dialer add-on fees" },
  { slug: "snov-io-vs-hunter-io", a: "snov-io", b: "hunter-io", title: "Snov.io vs Hunter", focus: "Outreach suite vs unlimited-seat email lookup" },
  { slug: "expandi-vs-heyreach", a: "expandi", b: "heyreach", title: "Expandi vs HeyReach", focus: "Per-sender LinkedIn automation seat pricing" },
  { slug: "mailreach-vs-warmupinbox", a: "mailreach", b: "warmupinbox", title: "Mailreach vs Warmup Inbox", focus: "Per-mailbox warm-up rate comparison" },
  { slug: "warmbox-vs-warmupinbox", a: "warmbox", b: "warmupinbox", title: "Warmbox vs Warmup Inbox", focus: "Inbox bundles vs single-mailbox pricing" },
  { slug: "folderly-vs-glockapps", a: "folderly", b: "glockapps", title: "Folderly vs GlockApps", focus: "High-touch per-mailbox vs placement testing" },
  { slug: "zerobounce-vs-glockapps", a: "zerobounce", b: "glockapps", title: "ZeroBounce vs GlockApps", focus: "Validation credits vs deliverability monitoring" },
  { slug: "clay-com-vs-hunter-io", a: "clay-com", b: "hunter-io", title: "Clay vs Hunter", focus: "Waterfall workflow credits vs simple lookup" },
  { slug: "lusha-vs-rocketreach", a: "lusha", b: "rocketreach", title: "Lusha vs RocketReach", focus: "Flat credit bundles vs per-user annual seats" },
  { slug: "apollo-io-vs-lusha", a: "apollo-io", b: "lusha", title: "Apollo.io vs Lusha", focus: "Per-seat outbound vs contact credit plan" },
  { slug: "fathom-video-vs-fireflies-ai", a: "fathom-video", b: "fireflies-ai", title: "Fathom vs Fireflies.ai", focus: "Freemium sales call recorder seat pricing" },
  { slug: "avoma-vs-grain-co", a: "avoma", b: "grain-co", title: "Avoma vs Grain", focus: "$19/seat recorder tiers and coaching add-ons" },
  { slug: "fireflies-ai-vs-otter-ai", a: "fireflies-ai", b: "otter-ai", title: "Fireflies.ai vs Otter.ai", focus: "Sub-$11/seat annual transcription benchmarks" },
  { slug: "meetgeek-vs-krisp-ai", a: "meetgeek", b: "krisp-ai", title: "MeetGeek vs Krisp", focus: "Budget AI meeting notes and noise isolation" },
  { slug: "granola-so-vs-circleback", a: "granola-so", b: "circleback", title: "Granola vs Circleback", focus: "Bot-free vs standard AI note-taker seats" },
  { slug: "read-ai-vs-fathom-video", a: "read-ai", b: "fathom-video", title: "Read.ai vs Fathom", focus: "$15/user/mo annual meeting analytics math" },
  { slug: "rb2b-vs-snitcher", a: "rb2b", b: "snitcher", title: "RB2B vs Snitcher", focus: "Person-level vs company-level visitor ID" },
  { slug: "rb2b-vs-factors-ai", a: "rb2b", b: "factors-ai", title: "RB2B vs Factors.ai", focus: "SMB visitor tracker vs ABM intent suite" },
  { slug: "postal-oss-vs-listmonk-oss", a: "postal-oss", b: "listmonk-oss", title: "Postal vs listmonk", focus: "MIT mail server vs AGPL-3.0 campaign engine" },
  { slug: "listmonk-oss-vs-billionmail-oss", a: "listmonk-oss", b: "billionmail-oss", title: "listmonk vs BillionMail", focus: "Active AGPL-3.0 self-hosted sending stacks" },
  { slug: "faster-whisper-oss-vs-whisperx-oss", a: "faster-whisper-oss", b: "whisperx-oss", title: "faster-whisper vs WhisperX", focus: "MIT vs BSD-2-Clause local transcription" },
  { slug: "suitecrm-oss-vs-espocrm-oss", a: "suitecrm-oss", b: "espocrm-oss", title: "SuiteCRM vs EspoCRM", focus: "AGPL-3.0 self-hosted B2B CRM alternatives" },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "founder-1s-3mb-annual", title: "Solo Founder (1 seat · 3 inboxes · annual)", seats: 1, mailboxes: 3, credits: 5, cycle: "annual", persona: "Founder-led outbound test with 3 warmup domains" },
  { slug: "founder-1s-3mb-monthly", title: "Solo Founder (1 seat · 3 inboxes · monthly)", seats: 1, mailboxes: 3, credits: 5, cycle: "monthly", persona: "Month-to-month validation before annual lock-in" },
  { slug: "micro-2s-6mb-annual", title: "Early Team (2 seats · 6 inboxes · annual)", seats: 2, mailboxes: 6, credits: 10, cycle: "annual", persona: "Two founders splitting discovery calls and email" },
  { slug: "seed-3s-10mb-annual", title: "Seed Outbound (3 seats · 10 inboxes · annual)", seats: 3, mailboxes: 10, credits: 20, cycle: "annual", persona: "First AE + two SDRs running cold campaigns" },
  { slug: "seed-3s-10mb-monthly", title: "Seed Outbound (3 seats · 10 inboxes · monthly)", seats: 3, mailboxes: 10, credits: 20, cycle: "monthly", persona: "Flexible sprint budget for launch quarter" },
  { slug: "smb-5s-15mb-annual", title: "SMB SDR Pod (5 seats · 15 inboxes · annual)", seats: 5, mailboxes: 15, credits: 25, cycle: "annual", persona: "Standard 5-seat outbound benchmark" },
  { slug: "smb-5s-15mb-monthly", title: "SMB SDR Pod (5 seats · 15 inboxes · monthly)", seats: 5, mailboxes: 15, credits: 25, cycle: "monthly", persona: "Annual vs monthly renewal comparison" },
  { slug: "agency-5s-50mb-annual", title: "Outbound Agency (5 seats · 50 inboxes)", seats: 5, mailboxes: 50, credits: 100, cycle: "annual", persona: "Small team managing high inbox count for clients" },
  { slug: "growth-8s-24mb-annual", title: "Growth Pod (8 seats · 24 inboxes · annual)", seats: 8, mailboxes: 24, credits: 50, cycle: "annual", persona: "Mid-size outbound team + call recording" },
  { slug: "sales-10s-30mb-annual", title: "Commercial Sales (10 seats · 30 inboxes)", seats: 10, mailboxes: 30, credits: 50, cycle: "annual", persona: "10-rep commercial team scaling sequences" },
  { slug: "sales-10s-30mb-monthly", title: "Commercial Sales (10 seats · 30 inboxes · monthly)", seats: 10, mailboxes: 30, credits: 50, cycle: "monthly", persona: "Peak-quarter monthly billing impact" },
  { slug: "revops-15s-45mb-annual", title: "RevOps Stack (15 seats · 45 inboxes · annual)", seats: 15, mailboxes: 45, credits: 100, cycle: "annual", persona: "Regional pods combining enrichment and notes" },
  { slug: "revops-20s-60mb-annual", title: "Mid-Market Team (20 seats · 60 inboxes)", seats: 20, mailboxes: 60, credits: 150, cycle: "annual", persona: "20 AEs/SDRs using call intelligence daily" },
  { slug: "revops-25s-75mb-annual", title: "Scale Outbound (25 seats · 75 inboxes)", seats: 25, mailboxes: 75, credits: 200, cycle: "annual", persona: "Dedicated cold email infrastructure budget" },
  { slug: "revops-25s-75mb-monthly", title: "Scale Outbound (25 seats · 75 inboxes · monthly)", seats: 25, mailboxes: 75, credits: 200, cycle: "monthly", persona: "Monthly flexibility cost premium test" },
  { slug: "ops-30s-90mb-annual", title: "Multi-Region SDRs (30 seats · 90 inboxes)", seats: 30, mailboxes: 90, credits: 250, cycle: "annual", persona: "NA + EMEA pods sharing enrichment data" },
  { slug: "ent-40s-120mb-annual", title: "Enterprise Desk (40 seats · 120 inboxes)", seats: 40, mailboxes: 120, credits: 300, cycle: "annual", persona: "Large B2B sales floor with recorder seats" },
  { slug: "ent-50s-150mb-annual", title: "Enterprise Org (50 seats · 150 inboxes)", seats: 50, mailboxes: 150, credits: 500, cycle: "annual", persona: "50-seat outbound + call coaching evaluation" },
  { slug: "ent-75s-200mb-annual", title: "Global Revenue (75 seats · 200 inboxes)", seats: 75, mailboxes: 200, credits: 750, cycle: "annual", persona: "Global ABM, intent, and sequence budget" },
  { slug: "ent-100s-250mb-annual", title: "Scale Enterprise (100 seats · 250 inboxes)", seats: 100, mailboxes: 250, credits: 1000, cycle: "annual", persona: "100-rep sales org seat-vs-flat crossover" },
  { slug: "inbox-heavy-3s-100mb-annual", title: "Inbox-Heavy Sprint (3 seats · 100 inboxes)", seats: 3, mailboxes: 100, credits: 50, cycle: "annual", persona: "Why per-mailbox billing diverges from flat tiers" },
  { slug: "call-only-15s-1mb-annual", title: "Call-Intel Only (15 seats · 1 inbox)", seats: 15, mailboxes: 1, credits: 0, cycle: "annual", persona: "Inbound/AE teams buying meeting recorders only" },
  { slug: "call-only-50s-1mb-annual", title: "Call-Intel Scale (50 seats · 1 inbox)", seats: 50, mailboxes: 1, credits: 0, cycle: "annual", persona: "50-seat annual transcription comparison" },
  { slug: "lean-oss-5s-20mb-annual", title: "Self-Hosted Hybrid (5 seats · 20 inboxes)", seats: 5, mailboxes: 20, credits: 10, cycle: "annual", persona: "Pairing OSS mail/STT with paid enrichment" },
];

export const GUIDES: GuideMeta[] = [
  {
    slug: "sales-engagement-and-sequencing-pricing-2026",
    titleEn: "2026 Sales Engagement & Sequencing Pricing Guide",
    titleZh: "2026 销售序列与多渠道拓展软件定价指南",
    summaryEn: "Compare per-seat and flat-tier outbound platforms across 12 verified rate cards from Apollo.io, Reply.io, Mailshake, Klenty, and LinkedIn tools.",
    summaryZh: "对照 12 款已核验销售序列与多渠道拓展平台的席位单价、固定月费与年付折扣。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "cold-email-warmup-and-inbox-costs-2026",
    titleEn: "Cold Email Sending & Mailbox Warm-Up Costs (2026)",
    titleZh: "2026 冷邮件发信与邮箱培育成本基准",
    summaryEn: "Exact crossover math between unlimited-account flat tiers (Instantly, Smartlead) and per-mailbox fees (Mailreach, Warmup Inbox, Folderly).",
    summaryZh: "计算无限邮箱固定月费与按邮箱计费模式在不同发信规模下的成本分界点。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "enrichment-credits-and-call-intel-pricing-2026",
    titleEn: "Lead Enrichment Credits, Call Intelligence & Intent Pricing (2026)",
    titleZh: "2026 线索补全额度、通话分析与买家意向定价",
    summaryEn: "Side-by-side comparison of Clay, Lusha, Hunter, RocketReach, 10 verified meeting-recorder rate cards, and buyer-intent tools (RB2B, Snitcher, Factors.ai).",
    summaryZh: "横向比较数据补全额度包、10 款核价会议转录工具与 3 款买家意向软件公开价格。",
    publishedDate: "2026-12-25",
  },
  {
    slug: "open-source-outbound-and-transcription-audit-2026",
    titleEn: "Open-Source Email, CRM & Speech-to-Text SPDX Audit (2026)",
    titleZh: "2026 开源邮件、CRM 与语音转录仓库 SPDX 协议核查",
    summaryEn: "Complete audit of all 14 active clean-SPDX repositories (202,781 combined stars) and why three NOASSERTION repos were excluded.",
    summaryZh: "完整列出 14 个协议清晰的活跃开源仓库（合计 202,781 星标），并说明剔除 3 个协议不明仓库的原因。",
    publishedDate: "2026-12-25",
  },
];
