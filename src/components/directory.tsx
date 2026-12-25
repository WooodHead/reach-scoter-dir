import { useEffect, useMemo, useState } from "react";
import {
  CATEGORIES,
  estimateMonthly,
  formatMoney,
  items,
  logoPath,
  middleRange,
  previewPath,
  type BillingCycle,
  type CategoryId,
  type SalesTool,
} from "../lib/catalog";
import { PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel, modelLabel, unitLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";
import type { DiscoveredRepo } from "../worker/discovery";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startGoogleSignIn } = useAccount();

  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [pricingFilter, setPricingFilter] = useState<"all" | "commercial" | "freemium" | "oss" | "quote">("all");
  const [sortBy, setSortBy] = useState<"recommended" | "lowest" | "highest" | "name">("recommended");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [query, setQuery] = useState("");
  const [shownLimit, setShownLimit] = useState(24);

  const [seats, setSeats] = useState(5);
  const [mailboxes, setMailboxes] = useState(15);
  const [credits, setCredits] = useState(25);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [presetMsg, setPresetMsg] = useState<string | null>(null);

  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredRepo[]>([]);

  useEffect(() => {
    trackEvent("directory_visit", "/", locale);
    fetch("/api/discovery/items")
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { items?: DiscoveredRepo[] } | null;
        if (d?.items) setDiscovered(d.items);
      })
      .catch(() => {});
  }, [locale]);

  const input = useMemo(() => ({ seats, mailboxes, credits, cycle }), [seats, mailboxes, credits, cycle]);
  const band = useMemo(() => middleRange(input), [input]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = items.filter((it) => it.cat === c).length;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (pricingFilter !== "all" && it.model !== pricingFilter) return false;
      if (q) {
        const hay = `${it.name} ${it.slug} ${it.desc} ${it.cat} ${it.oss?.license || ""} ${it.oss?.repo || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "lowest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (ea === null ? 1e12 : ea) - (eb === null ? 1e12 : eb);
      });
    } else if (sortBy === "highest") {
      sorted.sort((a, b) => {
        const ea = estimateMonthly(a, input);
        const eb = estimateMonthly(b, input);
        return (eb === null ? -1 : eb) - (ea === null ? -1 : ea);
      });
    }
    return sorted;
  }, [cat, pricingFilter, query, sortBy, input]);

  const visible = filtered.slice(0, shownLimit);
  const remaining = Math.max(0, filtered.length - visible.length);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 2) return [prev[1], slug];
      trackEvent("compare_added", "/", locale, { slug });
      return [...prev, slug];
    });
  };

  const handleSavePreset = async () => {
    if (!account.loggedIn) {
      setPresetMsg(m.signInRequiredPreset);
      startGoogleSignIn(window.location.href);
      return;
    }
    const label = `${seats}s · ${mailboxes}mb · ${credits}k · ${cycle}`;
    const res = await fetch("/api/presets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ label, seats, mailboxes, credits, cycle }),
    });
    if (res.ok) {
      setPresetMsg(m.ctaSavedPreset);
      trackEvent("budget_saved", "/", locale, { seats, mailboxes, credits, cycle });
      window.setTimeout(() => setPresetMsg(null), 2600);
    }
  };

  const badgeClass = (model: SalesTool["model"]) => {
    if (model === "commercial") return "rs-badge rs-badge-cobalt";
    if (model === "freemium") return "rs-badge rs-badge-copper";
    if (model === "oss") return "rs-badge rs-badge-ink";
    return "rs-badge rs-badge-muted";
  };

  const renderRateShort = (it: SalesTool) => {
    if (it.model === "oss") return `${it.oss?.license || "OSS"}`;
    if (!it.rate) return m.unitQuote;
    const base = cycle === "annual" ? it.rate.annualMonthly : it.rate.monthlyRate;
    return `${formatMoney(base)} · ${unitLabel(it.rate.unit, m)}`;
  };

  const renderEst = (it: SalesTool) => {
    const est = estimateMonthly(it, input);
    if (est === null) return "—";
    if (est === 0) return m.freeLabel;
    return `${formatMoney(est)}${m.perMoSuffix}`;
  };

  return (
    <>
      <section className="rs-masthead">
        <h1>{m.heroTitle}</h1>
        <p className="rs-masthead-sub">{m.heroSubtitle}</p>
        <p className="rs-masthead-meta">{fmt(m.badgeCount, { count: items.length })}</p>
      </section>

      <div className="rs-strip-wrap">
        <div className="rs-ledger-strip" aria-label={m.estLabel}>
          <label className="rs-field">
            <span className="rs-field-label">{m.seatsLabel}</span>
            <input
              className="rs-input rs-mono"
              type="number"
              min={1}
              max={5000}
              value={seats}
              onChange={(e) => setSeats(Math.max(1, Math.min(5000, Number(e.target.value) || 1)))}
            />
          </label>
          <label className="rs-field">
            <span className="rs-field-label">{m.mailboxesLabel}</span>
            <input
              className="rs-input rs-mono"
              type="number"
              min={1}
              max={2000}
              value={mailboxes}
              onChange={(e) => setMailboxes(Math.max(1, Math.min(2000, Number(e.target.value) || 1)))}
            />
          </label>
          <label className="rs-field">
            <span className="rs-field-label">{m.creditsLabel}</span>
            <input
              className="rs-input rs-mono"
              type="number"
              min={0}
              max={10000}
              value={credits}
              onChange={(e) => setCredits(Math.max(0, Math.min(10000, Number(e.target.value) || 0)))}
            />
          </label>
          <div className="rs-field">
            <span className="rs-field-label">{m.cycleLabel}</span>
            <div className="rs-seg" role="group" aria-label={m.cycleLabel}>
              <button type="button" className={cycle === "annual" ? "is-active" : undefined} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
              <button type="button" className={cycle === "monthly" ? "is-active" : undefined} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
            </div>
          </div>

          <div className="rs-strip-result">
            <div>
              <span className="rs-strip-label">{m.estLabel} ({fmt(m.estRangeNote, { n: band.sampleCount })})</span>
              <div className="rs-strip-value rs-mono">
                {formatMoney(band.low)} – {formatMoney(band.high)}
                <span style={{ fontSize: 13, fontWeight: 500, color: "var(--rs-ink-muted)" }}>{m.perMoSuffix}</span>
              </div>
            </div>
            <div className="rs-strip-actions">
              <button type="button" className="rs-btn rs-btn-secondary" onClick={handleSavePreset}>{presetMsg || m.ctaSavePreset}</button>
              <a
                className="rs-btn rs-btn-secondary"
                href={`/api/export/workbook?mode=sample&seats=${seats}&mailboxes=${mailboxes}&credits=${credits}&cycle=${cycle}`}
                onClick={() => trackEvent("sample_download", "/", locale)}
              >
                {m.ctaSample}
              </a>
            </div>
          </div>
        </div>
      </div>

      <main className="rs-main">
        <div className="rs-tabs" role="tablist" aria-label="Categories">
          <button
            type="button"
            className={`rs-tab${cat === "all" ? " is-active" : ""}`}
            onClick={() => { setCat("all"); setShownLimit(24); }}
          >
            <span>{m.catAll}</span>
            <span className="rs-tab-cnt">{catCounts.all}</span>
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={`rs-tab${cat === c ? " is-active" : ""}`}
              onClick={() => { setCat(c); setShownLimit(24); }}
            >
              <span>{categoryLabel(c, m)}</span>
              <span className="rs-tab-cnt">{catCounts[c]}</span>
            </button>
          ))}
        </div>

        <div className="rs-toolbar">
          <div className="rs-search-wrap">
            <i className="ri-search-line" aria-hidden="true" />
            <input
              className="rs-search"
              type="search"
              value={query}
              placeholder={m.searchPlaceholder}
              aria-label={m.searchPlaceholder}
              onChange={(e) => { setQuery(e.target.value); setShownLimit(24); }}
            />
          </div>

          <div className="rs-toolbar-right">
            <select
              className="rs-select"
              aria-label={m.filterAllPricing}
              value={pricingFilter}
              onChange={(e) => { setPricingFilter(e.target.value as typeof pricingFilter); setShownLimit(24); }}
            >
              <option value="all">{m.filterAllPricing}</option>
              <option value="commercial">{m.filterVerifiedUsd}</option>
              <option value="freemium">{m.filterFreemium}</option>
              <option value="oss">{m.filterOss}</option>
              <option value="quote">{m.filterQuote}</option>
            </select>

            <select
              className="rs-select"
              aria-label={m.sortRecommended}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            >
              <option value="recommended">{m.sortRecommended}</option>
              <option value="lowest">{m.sortLowest}</option>
              <option value="highest">{m.sortHighest}</option>
              <option value="name">{m.sortName}</option>
            </select>

            <div className="rs-view-toggle" role="group" aria-label="View mode">
              <button type="button" className={viewMode === "grid" ? "is-active" : undefined} onClick={() => setViewMode("grid")}>{m.viewGrid}</button>
              <button type="button" className={viewMode === "table" ? "is-active" : undefined} onClick={() => setViewMode("table")}>{m.viewTable}</button>
            </div>
          </div>
        </div>

        <p className="rs-count-line">{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</p>

        {filtered.length === 0 ? (
          <div className="rs-panel" style={{ textAlign: "center" }}>
            <p style={{ margin: "0 0 14px", color: "var(--rs-ink-muted)" }}>{m.noResults}</p>
            <button type="button" className="rs-btn rs-btn-secondary" onClick={() => { setCat("all"); setPricingFilter("all"); setQuery(""); }}>
              {m.resetFilters}
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="rs-gallery">
            {visible.map((it) => (
              <article key={it.slug} className="rs-tile">
                <a href={localizePath(`/tools/${it.slug}`, locale)} aria-label={it.name}>
                  <img
                    className="rs-tile-thumb"
                    src={previewPath(it.slug)}
                    alt={`${it.name} preview`}
                    width={390}
                    height={244}
                    loading="lazy"
                  />
                </a>
                <div className="rs-tile-body">
                  <div className="rs-tile-head">
                    <img className="rs-logo" src={logoPath(it.slug)} alt="" width={24} height={24} loading="lazy" />
                    <a className="rs-tile-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span className={badgeClass(it.model)}>{modelLabel(it.model, m)}</span>
                    <span style={{ fontSize: 12, color: "var(--rs-ink-muted)" }}>{categoryLabel(it.cat, m)}</span>
                  </div>
                  <p className="rs-tile-desc">{it.desc}</p>
                  <div className="rs-tile-foot">
                    <span className="rs-tile-est">{renderEst(it)}</span>
                    <div className="rs-tile-links">
                      <label className="rs-check-label">
                        <input
                          type="checkbox"
                          checked={compareSlugs.includes(it.slug)}
                          onChange={() => toggleCompare(it.slug)}
                        />
                        <span>{m.btnCompare}</span>
                      </label>
                      <a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rs-table-wrap">
            <table className="rs-table">
              <thead>
                <tr>
                  <th>{m.colPlatform}</th>
                  <th>{m.colCategory}</th>
                  <th>{m.colModel}</th>
                  <th>{m.colUnit}</th>
                  <th>{m.colRate}</th>
                  <th>{m.colEstMo}</th>
                  <th>{m.colAction}</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((it) => (
                  <tr key={it.slug}>
                    <td>
                      <div className="rs-plat-row">
                        <img className="rs-logo" src={logoPath(it.slug)} alt="" width={24} height={24} loading="lazy" />
                        <a href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                      </div>
                    </td>
                    <td>{categoryLabel(it.cat, m)}</td>
                    <td><span className={badgeClass(it.model)}>{modelLabel(it.model, m)}</span></td>
                    <td>{it.model === "oss" ? m.modelOss : it.rate ? unitLabel(it.rate.unit, m) : m.unitQuote}</td>
                    <td className="rs-mono">{renderRateShort(it)}</td>
                    <td className="rs-mono" style={{ fontWeight: 600 }}>{renderEst(it)}</td>
                    <td><a href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {remaining > 0 && (
          <div className="rs-load-more">
            <button type="button" className="rs-btn rs-btn-secondary" onClick={() => setShownLimit((n) => n + 24)}>
              {fmt(m.loadMore, { remaining })}
            </button>
          </div>
        )}

        {discovered.length > 0 && (
          <section className="rs-oss-section">
            <div className="rs-section-head">
              <h2>{m.ossSectionTitle}</h2>
              <p>{m.ossSectionSub}</p>
            </div>
            <div className="rs-three-col">
              {discovered.map((repo) => (
                <article key={repo.slug} className="rs-oss-card">
                  <div className="rs-oss-top">
                    <strong style={{ fontSize: 15 }}>{repo.name}</strong>
                    <span className="rs-badge rs-badge-ink rs-mono">{repo.license}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: "var(--rs-ink-muted)" }}>{repo.description}</p>
                  <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", fontSize: 12.5, color: "var(--rs-ink-muted)" }}>
                    <span className="rs-mono">{repo.stars.toLocaleString("en-US")} {m.starsLabel}</span>
                    <a href={repo.githubUrl} target="_blank" rel="noopener noreferrer">{m.openRepo}</a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <aside className="rs-disclaimer" aria-label={m.disclaimerTitle}>
          <strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}
        </aside>
      </main>

      {compareSlugs.length > 0 && (
        <div className="rs-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>
          {compareSlugs.length === 2 && (
            <a className="rs-btn rs-btn-cobalt" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>
              {m.compareBarOpen}
            </a>
          )}
          <button type="button" className="rs-btn rs-btn-secondary" onClick={() => setCompareSlugs([])}>{m.compareBarClear}</button>
        </div>
      )}
    </>
  );
}
