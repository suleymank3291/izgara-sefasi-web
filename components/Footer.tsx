import Link from "next/link";
import CONFIG from "@/lib/config";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-5 py-16 md:px-8 md:py-20" style={{ backgroundColor: "#070504" }}>
      <div className="absolute inset-x-0 top-0 h-px" style={{ backgroundColor: "rgba(229,93,19,0.55)" }} />
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <p
            className="mb-5 leading-none"
            style={{ fontFamily: "var(--font-display)", color: "var(--accent)", fontSize: "clamp(2.8rem, 6vw, 6rem)", fontWeight: 500 }}
          >
            {CONFIG.marka}
          </p>
          <p className="max-w-md text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.66)" }}>
            {CONFIG.slogan}
          </p>
        </div>

        <nav className="flex flex-col gap-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
            Sayfalar
          </p>
          {CONFIG.navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm transition-opacity hover:opacity-70" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.35em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
            İletişim
          </p>
          {CONFIG.telefon && (
            <a href={`tel:${CONFIG.telefon}`} style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>{CONFIG.telefon}</a>
          )}
          <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>Instagram</a>
          <a href={CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>Google Yorumları</a>
          <p className="max-w-sm text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.62)" }}>{CONFIG.adres}</p>
          <p className="text-sm" style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.5)" }}>{CONFIG.saat}</p>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t pt-6 text-xs md:flex-row md:items-center md:justify-between" style={{ borderColor: "rgba(229,93,19,0.28)", fontFamily: "var(--font-sans)", color: "rgba(229,93,19,0.72)" }}>
        <span>© {new Date().getFullYear()} {CONFIG.marka}</span>
        <a href={CONFIG.ctaLink} target="_blank" rel="noopener noreferrer" className="font-bold uppercase tracking-[0.22em]" style={{ color: "var(--accent)" }}>
          {CONFIG.ctaMetin}
        </a>
      </div>
    </footer>
  );
}
