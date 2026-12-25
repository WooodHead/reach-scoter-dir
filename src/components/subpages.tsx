import { useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import {
  bySlug,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type SalesTool,
} from "../lib/catalog";
import type { GuideDoc } from "../lib/guides";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";

export function ToolDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const tool = bySlug.get(slug);
  const [seats, setSeats] = useState(5);
  const [mailboxes, setMailboxes] = useState(15);
  const [credits, setCredits] = useState(25);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");

  if (!tool) {
    return (
      <main className="rs-main">
        <div className="rs-panel" style={{ marginTop: 28 }}>
          <h1>404</h1>
          <a className="rs-btn rs-btn-cobalt" href={localizePath("/", locale)}>{m.backHome}</a>
        </div>
      </main>
    );
  }

  const est = estimateMonthly(tool, { seats, mailboxes, credits, cycle });
  const related = items.filter((it) => it.cat === tool.cat && it.slug !== tool.slug).slice(0, 6);

  return (
    <main className="rs-main" style={{ paddingTop: 24 }}>
      <p style={{ margin: "0 0 14px" }}><a href={localizePath("/", locale)}>{m.toolBack}</a></p>

      <div className="rs-two-col" style={{ alignItems: "start" }}>
        <div className="rs-panel">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
            <img className="rs-logo" style={{ width: 42, height: 42, borderRadius: 7 }} src={logoPath(tool.slug)} alt="" />
            <div>
              <h1 style={{ fontSize: 28 }}>{tool.name}</h1>
              <div style={{ display: "flex", gap: 8, marginTop: 4, flexWrap: "wrap" }}>
                <span className="rs-badge rs-badge-cobalt">{modelLabel(tool.model, m)}</span>
                <span className="rs-badge rs-badge-muted">{categoryLabel(tool.cat, m)}</span>
              </div>
            </div>
          </div>
          <img
            src={previewPath(tool.slug)}
            alt={`${tool.name} official preview`}
            style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", borderRadius: 8, border: "1px solid var(--rs-border)", marginBottom: 16 }}
          />
          <p style={{ margin: "0 0 16px", lineHeight: 1.65 }}>{tool.desc}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a className="rs-btn rs-btn-cobalt" href={tool.url} target="_blank" rel="noopener noreferrer">{m.toolVisitSite}</a>
            <a className="rs-btn rs-btn-secondary" href={tool.pricingUrl} target="_blank" rel="noopener noreferrer">{m.toolVisitPricing}</a>
          </div>
        </div>

        <div className="rs-panel" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <h2 style={{ fontSize: 22 }}>{tool.rate ? tool.rate.planName : tool.oss ? m.modelOss : m.unitQuote}</h2>
          {tool.rate ? (
            <>
              <div className="rs-calc-grid">
                <label className="rs-field">
                  <span className="rs-field-label">{m.seatsLabel}</span>
                  <input className="rs-input rs-mono" type="number" min={1} max={5000} value={seats} onChange={(e) => setSeats(Math.max(1, Number(e.target.value) || 1))} />
                </label>
                <label className="rs-field">
                  <span className="rs-field-label">{m.mailboxesLabel}</span>
                  <input className="rs-input rs-mono" type="number" min={1} max={2000} value={mailboxes} onChange={(e) => setMailboxes(Math.max(1, Number(e.target.value) || 1))} />
                </label>
                <label className="rs-field">
                  <span className="rs-field-label">{m.creditsLabel}</span>
                  <input className="rs-input rs-mono" type="number" min={0} max={10000} value={credits} onChange={(e) => setCredits(Math.max(0, Number(e.target.value) || 0))} />
                </label>
                <div className="rs-field">
                  <span className="rs-field-label">{m.cycleLabel}</span>
                  <div className="rs-seg">
                    <button type="button" className={cycle === "annual" ? "is-active" : undefined} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
                    <button type="button" className={cycle === "monthly" ? "is-active" : undefined} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
                  </div>
                </div>
              </div>
              <div style={{ paddingTop: 12, borderTop: "1px solid var(--rs-border)" }}>
                <span className="rs-strip-label">{fmt(m.toolEstAtCurrent, { seat: seats, mb: mailboxes, cr: credits, cycle: cycle === "annual" ? m.cycleAnnual : m.cycleMonthly })}</span>
                <div className="rs-strip-value rs-mono">{est !== null ? `${formatMoney(est)}${m.perMoSuffix}` : "—"}</div>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--rs-ink-muted)" }}><strong>{m.toolPricingNote}:</strong> {tool.rate.note}</p>
              <p style={{ margin: 0, fontSize: 12.5, color: "var(--rs-ink-muted)" }}>{m.toolVerifiedDate}: <span className="rs-mono">{tool.rate.verifiedDate}</span></p>
            </>
          ) : tool.oss ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <p style={{ margin: 0 }}><strong>{m.toolOssLicense}:</strong> <span className="rs-mono">{tool.oss.license}</span></p>
              <p style={{ margin: 0 }}><strong>{m.toolOssStars}:</strong> <span className="rs-mono">{tool.oss.stars.toLocaleString("en-US")}</span></p>
              <p style={{ margin: 0 }}><strong>{m.updatedLabel}:</strong> <span className="rs-mono">{tool.oss.pushedAt}</span></p>
              <p style={{ margin: 0, fontSize: 13.5, color: "var(--rs-ink-muted)" }}>Self-hosted software license cost is $0; mail relays, compute, and compliance review apply separately.</p>
            </div>
          ) : (
            <p style={{ margin: 0, color: "var(--rs-ink-muted)" }}>This vendor requires a custom sales quote. Confirm seat minimums, credit packs, and contract length directly on the vendor site.</p>
          )}
        </div>
      </div>

      <section className="rs-oss-section">
        <div className="rs-section-head"><h2>{m.toolRelated}</h2></div>
        <div className="rs-three-col">
          {related.map((it) => (
            <a key={it.slug} className="rs-oss-card" href={localizePath(`/tools/${it.slug}`, locale)} style={{ color: "inherit" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <img className="rs-logo" src={logoPath(it.slug)} alt="" width={24} height={24} />
                <strong>{it.name}</strong>
              </div>
              <span className="rs-badge rs-badge-muted" style={{ alignSelf: "flex-start" }}>{modelLabel(it.model, m)}</span>
            </a>
          ))}
        </div>
      </section>

      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function CompareIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="rs-main">
      <div className="rs-sub-head">
        <h1>{m.compareTitle}</h1>
        <p>{m.compareSub}</p>
      </div>
      <div className="rs-three-col">
        {COMPARE_PAIRS.map((p) => (
          <a key={p.slug} className="rs-oss-card" href={localizePath(`/compare/${p.slug}`, locale)} style={{ color: "inherit" }}>
            <strong style={{ fontSize: 16 }}>{p.title}</strong>
            <span style={{ fontSize: 13, color: "var(--rs-ink-muted)" }}>{p.focus}</span>
          </a>
        ))}
      </div>
      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function CompareDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const preset = COMPARE_PAIRS.find((p) => p.slug === slug);
  const parts = slug.split("-vs-");
  const a: SalesTool | undefined = bySlug.get(preset?.a || parts[0]);
  const b: SalesTool | undefined = bySlug.get(preset?.b || parts[1]);
  const sampleInput = { seats: 5, mailboxes: 15, credits: 25, cycle: "annual" as const };

  return (
    <main className="rs-main" style={{ paddingTop: 24 }}>
      <p style={{ margin: "0 0 12px" }}><a href={localizePath("/compare", locale)}>{m.navCompare}</a></p>
      {a && b ? (
        <>
          <div className="rs-sub-head" style={{ paddingTop: 0 }}>
            <h1>{a.name} vs {b.name}</h1>
            <p>{preset?.focus || m.compareSub}</p>
          </div>
          <div className="rs-table-wrap">
            <table className="rs-table">
              <thead>
                <tr>
                  <th>{m.colPlatform}</th>
                  <th>{m.colCategory}</th>
                  <th>{m.colModel}</th>
                  <th>{m.colUnit}</th>
                  <th>{m.colRate}</th>
                  <th>5s · 15mb · annual</th>
                </tr>
              </thead>
              <tbody>
                {[a, b].map((it) => {
                  const est = estimateMonthly(it, sampleInput);
                  return (
                    <tr key={it.slug}>
                      <td><a href={localizePath(`/tools/${it.slug}`, locale)}><strong>{it.name}</strong></a></td>
                      <td>{categoryLabel(it.cat, m)}</td>
                      <td>{modelLabel(it.model, m)}</td>
                      <td>{it.model === "oss" ? m.modelOss : it.rate ? unitLabel(it.rate.unit, m) : m.unitQuote}</td>
                      <td className="rs-mono">{it.rate ? formatMoney(it.rate.annualMonthly) : it.oss?.license || "—"}</td>
                      <td className="rs-mono" style={{ fontWeight: 700 }}>{est === null ? "—" : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="rs-two-col" style={{ marginTop: 18 }}>
            {[a, b].map((it) => (
              <div key={it.slug} className="rs-panel">
                <h2 style={{ fontSize: 20, marginBottom: 8 }}>{it.name}</h2>
                <p style={{ margin: "0 0 12px", fontSize: 14, color: "var(--rs-ink-muted)" }}>{it.rate?.note || it.desc}</p>
                <a className="rs-btn rs-btn-secondary" href={it.pricingUrl} target="_blank" rel="noopener noreferrer">{m.toolVisitPricing}</a>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="rs-panel"><p>{m.compareSelectTwo}</p></div>
      )}
      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function BudgetIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  return (
    <main className="rs-main">
      <div className="rs-sub-head">
        <h1>{m.budgetTitle}</h1>
        <p>{m.budgetSub}</p>
      </div>
      <div className="rs-three-col">
        {BUDGET_SCENARIOS.map((sc) => {
          const band = middleRange(sc);
          return (
            <a key={sc.slug} className="rs-oss-card" href={localizePath(`/budget/${sc.slug}`, locale)} style={{ color: "inherit" }}>
              <strong style={{ fontSize: 15.5 }}>{sc.title}</strong>
              <span style={{ fontSize: 13, color: "var(--rs-ink-muted)" }}>{sc.persona}</span>
              <span className="rs-mono" style={{ fontWeight: 700, color: "var(--rs-cobalt)" }}>
                {formatMoney(band.low)} – {formatMoney(band.high)}{m.perMoSuffix}
              </span>
            </a>
          );
        })}
      </div>
      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function BudgetDetailView(props: { slug: string; locale: SiteLocale; m: Messages }) {
  const { slug, locale, m } = props;
  const sc = BUDGET_SCENARIOS.find((s) => s.slug === slug);
  if (!sc) return <BudgetIndexView locale={locale} m={m} />;
  const rows = items
    .filter((it) => it.rate !== null || it.model === "oss")
    .map((it) => ({ it, est: estimateMonthly(it, sc) ?? 0 }))
    .sort((a, b) => a.est - b.est);
  const band = middleRange(sc);
  return (
    <main className="rs-main" style={{ paddingTop: 24 }}>
      <p style={{ margin: "0 0 12px" }}><a href={localizePath("/budget", locale)}>{m.navBudget}</a></p>
      <div className="rs-sub-head" style={{ paddingTop: 0 }}>
        <h1>{sc.title}</h1>
        <p>{sc.persona} · {m.estLabel}: <strong className="rs-mono">{formatMoney(band.low)} – {formatMoney(band.high)}{m.perMoSuffix}</strong></p>
      </div>
      <div className="rs-table-wrap">
        <table className="rs-table">
          <thead>
            <tr>
              <th>{m.colPlatform}</th>
              <th>{m.colCategory}</th>
              <th>{m.colUnit}</th>
              <th>{m.colEstMo}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ it, est }) => (
              <tr key={it.slug}>
                <td><a href={localizePath(`/tools/${it.slug}`, locale)}><strong>{it.name}</strong></a></td>
                <td>{categoryLabel(it.cat, m)}</td>
                <td>{it.model === "oss" ? m.modelOss : it.rate ? unitLabel(it.rate.unit, m) : m.unitQuote}</td>
                <td className="rs-mono" style={{ fontWeight: 700 }}>{est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function GuidesIndexView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const isZh = locale === "zh" || locale === "zh-tw";
  return (
    <main className="rs-main">
      <div className="rs-sub-head">
        <h1>{m.guidesTitle}</h1>
        <p>{m.guidesSub}</p>
        {locale !== "en" && locale !== "zh" && (
          <p style={{ marginTop: 8, fontSize: 13.5, color: "var(--rs-cobalt)" }}>{m.guidesBilingualNotice}</p>
        )}
      </div>
      <div className="rs-two-col">
        {GUIDES.map((g) => (
          <a key={g.slug} className="rs-panel" href={localizePath(`/guides/${g.slug}`, locale)} style={{ color: "inherit" }}>
            <span className="rs-mono" style={{ fontSize: 12, color: "var(--rs-ink-muted)" }}>{g.publishedDate}</span>
            <h2 style={{ fontSize: 21, margin: "6px 0 8px" }}>{isZh ? g.titleZh : g.titleEn}</h2>
            <p style={{ margin: 0, fontSize: 14, color: "var(--rs-ink-muted)" }}>{isZh ? g.summaryZh : g.summaryEn}</p>
          </a>
        ))}
      </div>
      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function GuideDetailView(props: { doc: GuideDoc | null; locale: SiteLocale; m: Messages }) {
  const { doc, locale, m } = props;
  if (!doc) return <GuidesIndexView locale={locale} m={m} />;
  return (
    <main className="rs-main" style={{ paddingTop: 24 }}>
      <article className="rs-guide-article">
        <p style={{ margin: "0 0 12px" }}><a href={localizePath("/guides", locale)}>{m.navGuides}</a></p>
        <div className="rs-sub-head" style={{ paddingTop: 0 }}>
          <span className="rs-mono" style={{ fontSize: 12.5, color: "var(--rs-ink-muted)" }}>{doc.publishedDate}</span>
          <h1 style={{ marginTop: 4 }}>{doc.title}</h1>
          {doc.subtitle && <p>{doc.subtitle}</p>}
        </div>

        {doc.sections.map((sec) => (
          <section key={sec.heading}>
            <h2>{sec.heading}</h2>
            {sec.paragraphs?.map((p, idx) => <p key={idx}>{p}</p>)}
            {sec.bullets && <ul>{sec.bullets.map((b, idx) => <li key={idx}>{b}</li>)}</ul>}
            {sec.table && (
              <div className="rs-table-wrap" style={{ marginTop: 12 }}>
                <table className="rs-table">
                  <thead><tr>{sec.table.headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{sec.table.rows.map((r, rIdx) => <tr key={rIdx}>{r.map((c, cIdx) => <td key={cIdx}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        {doc.faqs && doc.faqs.length > 0 && (
          <section>
            <h2>{m.guideFaq}</h2>
            {doc.faqs.map((f) => (
              <div key={f.q} style={{ marginBottom: 14 }}>
                <h3 style={{ fontSize: 17, marginBottom: 4 }}>{f.q}</h3>
                <p style={{ margin: 0, color: "var(--rs-ink-muted)" }}>{f.a}</p>
              </div>
            ))}
          </section>
        )}

        {doc.sources && doc.sources.length > 0 && (
          <section>
            <h2>{m.guideSources}</h2>
            <ul>
              {doc.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ul>
          </section>
        )}

        <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {doc.disclaimer || m.disclaimerBody}</aside>
      </article>
    </main>
  );
}
