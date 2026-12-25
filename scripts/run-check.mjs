import { chromium } from "playwright-core";

const BASE = process.env.VERIFY_URL || "https://reachscoter.windseed.app";
const mode = process.argv[2] || "verify";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const checks = [
  [200, "/"],
  [200, "/zh"],
  [200, "/ja"],
  [200, "/de"],
  [200, "/es"],
  [200, "/compare"],
  [200, "/compare/apollo-io-vs-reply-io"],
  [200, "/compare/postal-oss-vs-listmonk-oss"],
  [200, "/budget"],
  [200, "/budget/smb-5s-15mb-annual"],
  [200, "/guides"],
  [200, "/guides/sales-engagement-and-sequencing-pricing-2026"],
  [200, "/zh/guides/sales-engagement-and-sequencing-pricing-2026"],
  [200, "/guides/open-source-outbound-and-transcription-audit-2026"],
  [200, "/tools/apollo-io"],
  [200, "/tools/instantly-ai"],
  [200, "/tools/clay-com"],
  [200, "/tools/postal-oss"],
  [200, "/pricing"],
  [200, "/export"],
  [200, "/submit"],
  [200, "/account"],
  [200, "/privacy"],
  [200, "/terms"],
  [200, "/refund"],
  [200, "/media-credits"],
  [200, "/api/health"],
  [200, "/api/discovery/items"],
  [200, "/robots.txt"],
  [200, "/llms.txt"],
  [404, "/this-route-does-not-exist-404-check"],
];

let pass = 0;
for (const [exp, p] of checks) {
  const res = await fetch(`${BASE}${p}`, { headers: { "User-Agent": UA }, redirect: "manual" });
  if (res.status !== exp) {
    console.error(`[FAIL] ${res.status} (expected ${exp}) ${p}`);
    process.exit(1);
  }
  pass++;
  console.log(`[PASS] ${exp} ${p}`);
}

if (mode === "verify") {
  console.log(`VERIFY RESULT: ${pass}/${checks.length} PASS`);
  console.log("ALL VERIFY CHECKS PASSED");
  process.exit(0);
}

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA });
const page = await ctx.newPage();
await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 30000 });
const h1 = await page.locator("h1").textContent();
if (!h1 || h1.length < 10) throw new Error("Missing H1");
const tiles = await page.locator(".rs-tile").count();
if (tiles < 20) throw new Error(`Too few default gallery tiles: ${tiles}`);
await page.getByRole("button", { name: "Table" }).click();
const tblRows = await page.locator("table tbody tr").count();
if (tblRows < 20) throw new Error(`Too few table rows: ${tblRows}`);
const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, userAgent: UA });
const mPage = await mCtx.newPage();
await mPage.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 30000 });
const overflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
if (overflow) throw new Error("Horizontal overflow on 390px");
await browser.close();

const sampleRes = await fetch(`${BASE}/api/export/workbook?mode=sample&seats=5&mailboxes=15&credits=25&cycle=annual`);
if (sampleRes.status !== 200) throw new Error(`Sample download failed: ${sampleRes.status}`);
const proRes = await fetch(`${BASE}/api/export/workbook?mode=pro`);
if (proRes.status !== 401) throw new Error(`Pro gate failed: ${proRes.status}`);

console.log("[PASS] SM-08 integration checks (desktop gallery + table + 390px + workbook + auth gate)");
