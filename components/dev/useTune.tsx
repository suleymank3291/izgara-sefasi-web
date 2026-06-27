"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/* ─── useTune — dev-only canlı konumlama/ayar paneli ─────────────────
   AMAÇ: "bi tık sola / bi tık büyüt" uzaktan-kumanda döngüsünü öldürmek.
   Kullanıcı slider'larla canlı ayarlar → panel nihai sayıları verir → agent gömer.
   (8 nudge turu → 1 oturum.)

   AKTİVASYON: URL'de  ?tune  varsa açılır.
   ?tune YOKSA: panel render edilmez, CSS var set edilmez → CSS'teki
   var(--x, DEFAULT) fallback'leri devrede → PRODUCTION/normal davranış
   BİREBİR AYNI, sıfır maliyet. Hiçbir zaman canlı kullanıcıya görünmez.

   KULLANIM:
     const t = useTune("karsilama", {
       womenRight: { value: 14, min: -10, max: 40, step: 0.5, unit: "vw", css: "--t-women-right", label: "Kadınlar → sağ" },
       logoW:      { value: 440, min: 200, max: 720, step: 4,  unit: "px", css: "--t-logo-w",      label: "Logo en" },
     });
     // 1) CSS tarafı  → style/<style> içinde:  right: var(--t-women-right, 14vw)
     // 2) JS tarafı   → GSAP/JS param gerekiyorsa:  t.values.logoW
     // 3) panel       → JSX'e bir kez koy:  {t.panel}
     // 4) tune modu mu → t.active  (örn. tune'da animasyonu atlayıp resting göster)

   Değerler localStorage'a yazılır (namespace başına) → tuning oturumu reload'a dayanır.
   "Değerleri kopyala" → panodaki değerleri agent'a yapıştır, agent fallback'lere gömer.
──────────────────────────────────────────────────────────────────── */

export type TuneControl = {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  unit?: string; // "px" | "vw" | "vh" | "deg" | "%" | "" ...
  css?: string;  // "--t-..." → :root'a yazılır (varsa). Yoksa sadece values'ta döner.
};
export type TuneSchema = Record<string, TuneControl>;

export function useTune<T extends TuneSchema>(
  namespace: string,
  schema: T
): { values: Record<keyof T, number>; active: boolean; panel: ReactNode } {
  // schema inline obje → her render yeni referans. Effect'lerde ref'ten oku.
  const schemaRef = useRef(schema);
  schemaRef.current = schema;

  const [values, setValues] = useState<Record<string, number>>(() => {
    const o: Record<string, number> = {};
    for (const k in schema) o[k] = schema[k].value;
    return o;
  });
  const [active, setActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);

  // Aktivasyon (?tune) + localStorage hydrate — yalnız client, mount sonrası
  // (server + ilk client render = default → hydration mismatch yok).
  useEffect(() => {
    setMounted(true);
    const on = new URLSearchParams(window.location.search).has("tune");
    setActive(on);
    if (!on) return;
    try {
      const saved = JSON.parse(localStorage.getItem("tune:" + namespace) || "{}");
      if (saved && typeof saved === "object") setValues((v) => ({ ...v, ...saved }));
    } catch {}
  }, [namespace]);

  // CSS var uygula + persist — yalnız active
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const s = schemaRef.current;
    for (const k in s) {
      const c = s[k];
      if (c.css) root.style.setProperty(c.css, `${values[k]}${c.unit ?? ""}`);
    }
    try {
      localStorage.setItem("tune:" + namespace, JSON.stringify(values));
    } catch {}
  }, [active, values, namespace]);

  const set = (k: string, v: number) =>
    setValues((prev) => ({ ...prev, [k]: v }));

  const reset = () => {
    const s = schemaRef.current;
    const o: Record<string, number> = {};
    for (const k in s) o[k] = s[k].value;
    setValues(o);
    try {
      localStorage.removeItem("tune:" + namespace);
    } catch {}
  };

  const copy = () => {
    const s = schemaRef.current;
    const lines = Object.keys(s).map((k) => {
      const unit = s[k].unit ?? "";
      const css = s[k].css ? `   ${s[k].css}: ${values[k]}${unit};` : "";
      return `${k}: ${values[k]}${unit}${css}`;
    });
    const text = `/* tune: ${namespace} */\n${lines.join("\n")}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  };

  const ACC = "#FFC81E";
  const btnGhost: React.CSSProperties = {
    background: "transparent",
    color: "rgba(255,255,255,0.75)",
    border: "1px solid rgba(255,200,30,0.3)",
    borderRadius: 8,
    padding: "6px 10px",
    fontSize: 11,
    cursor: "pointer",
  };
  const btnPrimary: React.CSSProperties = {
    flex: 1,
    background: ACC,
    color: "#1A1206",
    border: "none",
    borderRadius: 8,
    padding: "7px 10px",
    fontSize: 11,
    fontWeight: 700,
    cursor: "pointer",
  };
  const numInput: React.CSSProperties = {
    width: 56,
    background: "rgba(0,0,0,0.35)",
    color: "#fff",
    border: "1px solid rgba(255,200,30,0.25)",
    borderRadius: 6,
    padding: "3px 6px",
    fontSize: 11,
    fontFamily: "inherit",
  };

  const panel =
    mounted && active
      ? createPortal(
          <div
            style={{
              position: "fixed",
              right: 16,
              bottom: 16,
              zIndex: 2147483647,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            }}
          >
            {open ? (
              <div
                style={{
                  width: 304,
                  maxHeight: "82vh",
                  overflowY: "auto",
                  background: "rgba(18,12,4,0.94)",
                  color: "#fff",
                  border: "1px solid rgba(255,200,30,0.35)",
                  borderRadius: 14,
                  boxShadow: "0 22px 55px -22px rgba(0,0,0,0.75)",
                  backdropFilter: "blur(6px)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    borderBottom: "1px solid rgba(255,200,30,0.2)",
                    position: "sticky",
                    top: 0,
                    background: "rgba(18,12,4,0.97)",
                  }}
                >
                  <span style={{ fontSize: 11, letterSpacing: "0.14em", color: ACC, fontWeight: 700 }}>
                    ⚙ TUNE · {namespace}
                  </span>
                  <button onClick={() => setOpen(false)} style={btnGhost} aria-label="Küçült">
                    —
                  </button>
                </div>

                <div style={{ padding: "12px", display: "flex", flexDirection: "column", gap: 13 }}>
                  {Object.keys(schemaRef.current).map((k) => {
                    const c = schemaRef.current[k];
                    return (
                      <div key={k} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                          <span style={{ opacity: 0.85 }}>{c.label ?? k}</span>
                          <span style={{ color: ACC }}>
                            {values[k]}
                            {c.unit}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                          <input
                            type="range"
                            min={c.min ?? 0}
                            max={c.max ?? 100}
                            step={c.step ?? 1}
                            value={values[k]}
                            onChange={(e) => set(k, parseFloat(e.target.value))}
                            style={{ flex: 1, accentColor: ACC }}
                          />
                          <input
                            type="number"
                            min={c.min}
                            max={c.max}
                            step={c.step ?? 1}
                            value={values[k]}
                            onChange={(e) => set(k, parseFloat(e.target.value) || 0)}
                            style={numInput}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 8,
                    padding: "10px 12px",
                    borderTop: "1px solid rgba(255,200,30,0.2)",
                    position: "sticky",
                    bottom: 0,
                    background: "rgba(18,12,4,0.97)",
                  }}
                >
                  <button onClick={copy} style={btnPrimary}>
                    {copied ? "✓ Kopyalandı" : "Değerleri kopyala"}
                  </button>
                  <button onClick={reset} style={btnGhost}>
                    Sıfırla
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setOpen(true)}
                style={{
                  background: "rgba(18,12,4,0.94)",
                  color: ACC,
                  border: "1px solid rgba(255,200,30,0.4)",
                  borderRadius: 999,
                  padding: "8px 14px",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  cursor: "pointer",
                }}
              >
                ⚙ TUNE · {namespace}
              </button>
            )}
          </div>,
          document.body
        )
      : null;

  return { values: values as Record<keyof T, number>, active, panel };
}
