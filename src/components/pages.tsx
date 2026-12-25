import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES, items } from "../lib/catalog";
import { PROD_ORIGIN, PRODUCT_ID } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { categoryLabel } from "../lib/labels";
import { createWindseedAccountHook } from "../lib/shared-kit/directory-account-client";
import { trackEvent } from "../lib/telemetry";

const useAccount = createWindseedAccountHook(PRODUCT_ID, PROD_ORIGIN);

export function PricingView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startCheckout } = useAccount();
  const [err, setErr] = useState<string | null>(null);

  const buy = async (plan: "pro" | "featured") => {
    setErr(null);
    trackEvent("checkout_started", "/pricing", locale, { plan });
    const res = await startCheckout(plan);
    if (!res.ok) setErr(res.error || m.buyCheckoutErr);
  };

  return (
    <main className="rs-main">
      <div className="rs-sub-head">
        <h1>{m.pricingTitle}</h1>
        <p>{m.pricingSub}</p>
      </div>
      {err && <p style={{ color: "#b91c1c", fontWeight: 600 }}>{err}</p>}
      <div className="rs-two-col">
        <div className="rs-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 23 }}>{m.proTitle}</h2>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="rs-mono" style={{ fontSize: 38, fontWeight: 700 }}>{m.proPrice}</span>
            <span style={{ color: "var(--rs-ink-muted)" }}>{m.proPeriod}</span>
          </div>
          <p style={{ margin: 0, color: "var(--rs-ink-muted)" }}>{m.proDesc}</p>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>{m.proF1}</li>
            <li>{m.proF2}</li>
            <li>{m.proF3}</li>
            <li>{m.proF4}</li>
          </ul>
          <div style={{ marginTop: "auto", paddingTop: 10 }}>
            {account.active ? (
              <a className="rs-btn rs-btn-cobalt" href="/api/export/workbook?mode=pro">{m.proOwned}</a>
            ) : (
              <button type="button" className="rs-btn rs-btn-cobalt" onClick={() => void buy("pro")}>{m.proCta}</button>
            )}
          </div>
        </div>

        <div className="rs-panel" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h2 style={{ fontSize: 23 }}>{m.featTitle}</h2>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="rs-mono" style={{ fontSize: 38, fontWeight: 700 }}>{m.featPrice}</span>
            <span style={{ color: "var(--rs-ink-muted)" }}>{m.featPeriod}</span>
          </div>
          <p style={{ margin: 0, color: "var(--rs-ink-muted)" }}>{m.featDesc}</p>
          <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>{m.featF1}</li>
            <li>{m.featF2}</li>
            <li>{m.featF3}</li>
            <li>{m.featF4}</li>
          </ul>
          <div style={{ marginTop: "auto", paddingTop: 10 }}>
            <a className="rs-btn rs-btn-ink" href={localizePath("/submit", locale)}>{m.featCta}</a>
          </div>
        </div>
      </div>
      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function ExportView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { account, startCheckout, startGoogleSignIn } = useAccount();
  const [err, setErr] = useState<string | null>(null);

  const buyPro = async () => {
    setErr(null);
    trackEvent("checkout_started", "/export", locale, { plan: "pro" });
    const res = await startCheckout("pro");
    if (!res.ok) setErr(res.error || m.buyCheckoutErr);
  };

  return (
    <main className="rs-main" style={{ paddingTop: 28 }}>
      <div className="rs-panel" style={{ maxWidth: 680 }}>
        <h1 style={{ fontSize: 32, marginBottom: 10 }}>{m.exportTitle}</h1>
        <p style={{ margin: "0 0 18px", color: "var(--rs-ink-muted)" }}>{m.exportSub}</p>
        {err && <p style={{ color: "#b91c1c", fontWeight: 600 }}>{err}</p>}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
          <a
            className="rs-btn rs-btn-secondary"
            href="/api/export/workbook?mode=sample&seats=5&mailboxes=15&credits=25&cycle=annual"
            onClick={() => trackEvent("sample_download", "/export", locale)}
          >
            {m.exportSampleBtn}
          </a>
          {account.active ? (
            <a
              className="rs-btn rs-btn-cobalt"
              href="/api/export/workbook?mode=pro&seats=5&mailboxes=15&credits=25&cycle=annual"
              onClick={() => trackEvent("export_download", "/export", locale)}
            >
              {m.exportProBtn}
            </a>
          ) : (
            <button type="button" className="rs-btn rs-btn-cobalt" onClick={() => void buyPro()}>{m.exportBuyBtn}</button>
          )}
        </div>
        {!account.loggedIn && (
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--rs-ink-muted)" }}>
            {m.exportSignInHint}{" "}
            <button type="button" className="rs-btn rs-btn-secondary" style={{ marginLeft: 8 }} onClick={() => startGoogleSignIn(window.location.href)}>
              {m.accountSignIn}
            </button>
          </p>
        )}
      </div>
      <aside className="rs-disclaimer"><strong>{m.disclaimerTitle}:</strong> {m.disclaimerBody}</aside>
    </main>
  );
}

export function SubmitView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const { startCheckout } = useAccount();
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState("sales-engagement");
  const [pricingModel, setPricingModel] = useState("commercial");
  const [startingPrice, setStartingPrice] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [tier, setTier] = useState<"free" | "featured">("free");
  const [msg, setMsg] = useState<string | null>(null);
  const [isErr, setIsErr] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setIsErr(false);
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toolName: name, website, category, pricingModel, startingPrice, contactEmail: email, summary, tier }),
    });
    const d = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string };
    if (!res.ok || !d.ok || !d.id) {
      setIsErr(true);
      setMsg(m.submitErr);
      return;
    }
    trackEvent("vendor_submitted", "/submit", locale, { tier });
    if (tier === "featured") {
      const ck = await startCheckout("featured", d.id);
      if (!ck.ok) {
        setIsErr(true);
        setMsg(ck.error || m.buyCheckoutErr);
      }
      return;
    }
    setMsg(fmt(m.submitOk, { id: d.id }));
    setName("");
    setWebsite("");
    setStartingPrice("");
    setSummary("");
  };

  return (
    <main className="rs-main">
      <div className="rs-sub-head">
        <h1>{m.submitTitle}</h1>
        <p>{m.submitSub}</p>
      </div>
      <div className="rs-panel" style={{ maxWidth: 680 }}>
        <form className="rs-form" onSubmit={(e) => void onSubmit(e)}>
          <label className="rs-field">
            <span className="rs-field-label">{m.submitName}</span>
            <input className="rs-input" required value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="rs-field">
            <span className="rs-field-label">{m.submitWebsite}</span>
            <input className="rs-input" type="url" required placeholder="https://" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
          <div className="rs-calc-grid">
            <label className="rs-field">
              <span className="rs-field-label">{m.submitCategory}</span>
              <select className="rs-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel(c, m)}</option>)}
              </select>
            </label>
            <label className="rs-field">
              <span className="rs-field-label">{m.submitModel}</span>
              <select className="rs-select" value={pricingModel} onChange={(e) => setPricingModel(e.target.value)}>
                <option value="commercial">{m.modelCommercial}</option>
                <option value="freemium">{m.modelFreemium}</option>
                <option value="oss">{m.modelOss}</option>
                <option value="quote">{m.modelQuote}</option>
              </select>
            </label>
          </div>
          <div className="rs-calc-grid">
            <label className="rs-field">
              <span className="rs-field-label">{m.submitStarting}</span>
              <input className="rs-input" placeholder="$49/seat/mo" value={startingPrice} onChange={(e) => setStartingPrice(e.target.value)} />
            </label>
            <label className="rs-field">
              <span className="rs-field-label">{m.submitEmail}</span>
              <input className="rs-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
          </div>
          <label className="rs-field">
            <span className="rs-field-label">{m.submitSummary}</span>
            <textarea className="rs-textarea" required minLength={10} value={summary} onChange={(e) => setSummary(e.target.value)} />
          </label>
          <label className="rs-field">
            <span className="rs-field-label">{m.navPricing}</span>
            <select className="rs-select" value={tier} onChange={(e) => setTier(e.target.value as "free" | "featured")}>
              <option value="free">{m.submitTierFree}</option>
              <option value="featured">{m.submitTierFeat}</option>
            </select>
          </label>
          <div>
            <button type="submit" className="rs-btn rs-btn-cobalt">{m.submitBtn}</button>
          </div>
          {msg && <p style={{ margin: 0, fontWeight: 600, color: isErr ? "#b91c1c" : "var(--rs-cobalt)" }}>{msg}</p>}
        </form>
      </div>
    </main>
  );
}

export function AccountView(props: { locale: SiteLocale; m: Messages }) {
  const { m } = props;
  const { account, startGoogleSignIn, signOut } = useAccount();
  const [presets, setPresets] = useState<Array<{ id: string; label: string; seats: number; mailboxes: number; credits: number; cycle: string }>>([]);

  useEffect(() => {
    if (!account.loggedIn) return;
    fetch("/api/presets", { credentials: "include" })
      .then((r) => (r.ok ? r.json() : null))
      .then((raw) => {
        const d = raw as { presets?: typeof presets } | null;
        if (d?.presets) setPresets(d.presets);
      })
      .catch(() => {});
  }, [account.loggedIn]);

  return (
    <main className="rs-main">
      <div className="rs-sub-head">
        <h1>{m.accountTitle}</h1>
        <p>{m.accountSub}</p>
      </div>
      <div className="rs-panel" style={{ maxWidth: 640, display: "flex", flexDirection: "column", gap: 14 }}>
        {account.loading ? (
          <p style={{ margin: 0 }}>{m.loadingText}</p>
        ) : account.loggedIn ? (
          <>
            <p style={{ margin: 0 }}><strong>{m.accountSignedInAs}:</strong> {account.email}</p>
            <p style={{ margin: 0 }}><strong>{m.accountPlan}:</strong> <span className="rs-mono">{account.plan}</span></p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {account.active && (
                <a className="rs-btn rs-btn-cobalt" href="/api/export/workbook?mode=pro">{m.exportProBtn}</a>
              )}
              <button type="button" className="rs-btn rs-btn-secondary" onClick={() => void signOut()}>{m.accountSignOut}</button>
            </div>
            <div style={{ paddingTop: 12, borderTop: "1px solid var(--rs-border)" }}>
              <h2 style={{ fontSize: 19, marginBottom: 8 }}>{m.accountPresets}</h2>
              {presets.length === 0 ? (
                <p style={{ margin: 0, color: "var(--rs-ink-muted)" }}>{m.accountNoPresets}</p>
              ) : (
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {presets.map((p) => <li key={p.id} className="rs-mono">{p.label}</li>)}
                </ul>
              )}
            </div>
          </>
        ) : (
          <div>
            <button type="button" className="rs-btn rs-btn-cobalt" onClick={() => startGoogleSignIn(window.location.href)}>{m.accountSignIn}</button>
          </div>
        )}
      </div>
    </main>
  );
}

export function InfoPageView(props: { kind: "privacy" | "terms" | "refund" | "media-credits"; locale: SiteLocale; m: Messages }) {
  const { kind, locale, m } = props;
  const title =
    kind === "privacy" ? m.footerPrivacy :
    kind === "terms" ? m.footerTerms :
    kind === "refund" ? m.footerRefund :
    m.creditsTitle;
  const body =
    kind === "privacy" ? m.privacyBody :
    kind === "terms" ? m.termsBody :
    kind === "refund" ? m.refundBody :
    m.creditsSub;

  return (
    <main className="rs-main" style={{ paddingTop: 28 }}>
      <div className="rs-panel" style={{ maxWidth: 820 }}>
        <h1 style={{ fontSize: 32, marginBottom: 12 }}>{title}</h1>
        <p style={{ margin: "0 0 18px", lineHeight: 1.7 }}>{body}</p>
        {kind === "media-credits" && (
          <p style={{ margin: "0 0 18px", color: "var(--rs-ink-muted)" }}>
            Total indexed platforms with local logo and preview assets: <strong className="rs-mono">{items.length}</strong>. All vendor names and marks belong to their respective owners.
          </p>
        )}
        <a className="rs-btn rs-btn-secondary" href={localizePath("/", locale)}>{m.backHome}</a>
      </div>
    </main>
  );
}
