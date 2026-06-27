import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";

/* ─── Bilgi satırı ─── */
function Satir({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <p style={{
        fontFamily: "var(--font-sans)", fontSize: "0.6rem", fontWeight: 700,
        letterSpacing: "0.45em", textTransform: "uppercase",
        color: "var(--accent)", margin: 0,
      }}>
        {label}
      </p>
      <div style={{
        fontFamily: "var(--font-sans)", fontSize: "0.95rem",
        color: "rgba(245,238,226,0.85)", lineHeight: 1.6,
      }}>
        {children}
      </div>
    </div>
  );
}

/* ─── Harita ─── */
function Harita() {
  return (
    <div style={{
      position: "relative", borderRadius: "1.5rem", overflow: "hidden",
      minHeight: "clamp(340px, 46vw, 560px)", height: "100%",
      border: "1px solid rgba(245,238,226,0.1)",
    }}>
      <iframe
        src={CONFIG.googleMapsEmbed}
        title="Izgara Sefası — Konum"
        width="100%" height="100%"
        style={{ border: 0, display: "block", minHeight: "clamp(340px, 46vw, 560px)", filter: "saturate(0.85) contrast(0.95)" }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={CONFIG.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "absolute", top: 14, right: 14,
          fontFamily: "var(--font-sans)", fontSize: "0.6rem", fontWeight: 600,
          letterSpacing: "0.28em", textTransform: "uppercase",
          color: "var(--char)", textDecoration: "none",
          backgroundColor: "rgba(245,238,226,0.94)", backdropFilter: "blur(8px)",
          padding: "9px 16px", borderRadius: 999, boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
        }}
      >
        Yol Tarifi Al →
      </a>
    </div>
  );
}

/* ─── Pill buton ─── */
function Pill({ href, filled, children }: { href: string; filled?: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      style={{
        fontFamily: "var(--font-sans)", fontSize: "0.65rem", fontWeight: 700,
        letterSpacing: "0.2em", textTransform: "uppercase", textDecoration: "none",
        padding: "12px 22px", borderRadius: 999,
        color: filled ? "var(--char)" : "rgba(245,238,226,0.85)",
        backgroundColor: filled ? "var(--accent)" : "transparent",
        border: filled ? "none" : "1.5px solid rgba(245,238,226,0.22)",
      }}
    >
      {children}
    </a>
  );
}

/* ─── Sayfa ─── */
export default function IletisimPage() {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: "100svh", paddingTop: 80 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(5rem,9vw,8rem) clamp(1.5rem,5vw,3rem) clamp(5rem,10vw,8rem)" }}>

          {/* Başlık */}
          <div style={{ marginBottom: "clamp(3rem,6vw,5rem)" }}>
            <p style={{
              fontFamily: "var(--font-sans)", fontSize: "0.62rem", fontWeight: 700,
              letterSpacing: "0.5em", textTransform: "uppercase",
              color: "var(--accent)", marginBottom: "1rem",
            }}>
              Bize Ulaşın
            </p>
            <h1 style={{
              fontFamily: "var(--font-display)", fontWeight: 400, lineHeight: 1.02,
              color: "var(--paper)", fontSize: "clamp(3rem, 7vw, 5.5rem)",
              letterSpacing: "-0.02em", margin: 0,
            }}>
              İletişim{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>— adres, saat ve harita.</em>
            </h1>
          </div>

          {/* Grid: bilgi kartı + harita */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "clamp(12px, 2vw, 20px)", alignItems: "stretch",
          }}>

            {/* Sol: bilgi kartı */}
            <div style={{
              backgroundColor: "var(--char-2)",
              border: "1px solid rgba(245,238,226,0.08)",
              borderRadius: "1.5rem", padding: "clamp(2rem,4vw,3rem)",
              display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "2rem",
            }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
                <div>
                  <p style={{
                    fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 400,
                    fontSize: "clamp(1.7rem, 3vw, 2.3rem)", color: "var(--paper)", lineHeight: 1.1, margin: 0,
                  }}>
                    {CONFIG.marka}
                  </p>
                  <p style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", color: "rgba(245,238,226,0.45)", marginTop: "0.4rem" }}>
                    {CONFIG.slogan}
                  </p>
                </div>

                <Satir label="Adres">{CONFIG.adres}</Satir>
                <Satir label="Çalışma Saatleri">{CONFIG.saat}</Satir>
                <Satir label="Instagram">
                  <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer"
                    style={{ color: "var(--accent)", textDecoration: "none" }}>
                    {CONFIG.instagramHandle} →
                  </a>
                </Satir>
                <Satir label="Google">
                  <a href={CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer"
                    style={{ color: "var(--accent)", textDecoration: "none" }}>
                    Yorumları Gör →
                  </a>
                </Satir>
              </div>

              {/* CTA butonları */}
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <Pill href={CONFIG.googleMapsUrl} filled>Yol Tarifi</Pill>
                <Pill href={CONFIG.instagram}>Instagram</Pill>
              </div>
            </div>

            {/* Sağ: harita */}
            <Harita />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
