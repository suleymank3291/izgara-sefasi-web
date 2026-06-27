"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import CONFIG from "@/lib/config";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [logoShown, setLogoShown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  /* Anasayfada merkez logo Hero'daki fixed logodur; Navbar sadece zemin/link modunu degistirir.
     Diger sayfalarda navbar opak + kendi logosu hep gorunur. */
  const isHome = pathname === "/";

  useEffect(() => {
    const isHeroLogoDocked = () =>
      document.documentElement.dataset.heroLogoDocked === "true" ||
      window.scrollY > window.innerHeight * 0.6;

    const syncNav = () => {
      setScrolled(isHome ? isHeroLogoDocked() : window.scrollY > 20);
      setLogoShown(!isHome);
    };

    syncNav();
    window.addEventListener("scroll", syncNav, { passive: true });
    window.addEventListener("hero-logo-docked", syncNav as EventListener);
    return () => {
      window.removeEventListener("scroll", syncNav);
      window.removeEventListener("hero-logo-docked", syncNav as EventListener);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* Tüm sayfalar dark global bg üstünde → navbar her yerde şeffaf başlar,
     scroll'da kömür zemine geçer (eski beyaz/paper başlangıç kaldırıldı). */
  const textColor = scrolled ? "var(--paper)" : "#ffffff";
  const navBg     = scrolled ? "var(--char)"  : "transparent";

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{ backgroundColor: navBg, backdropFilter: scrolled ? "blur(12px)" : "none" }}
      >
        <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between">

          {/* Sol nav linkleri */}
          <div className="hidden md:flex items-center gap-8">
            {CONFIG.navLinks.slice(0, 2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[11px] tracking-[0.18em] uppercase transition-opacity duration-300 hover:opacity-60 font-bold"
                style={{ fontFamily: "var(--font-sans)", color: textColor }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Orta — logo (hero'dan handoff ile belirir) */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link
              href="/"
              className="block transition-opacity duration-300"
              style={{ opacity: logoShown ? 1 : 0, pointerEvents: logoShown ? "auto" : "none" }}
              aria-label={CONFIG.marka}
            >
              <Image
                src={CONFIG.hero.logo}
                alt={CONFIG.marka}
                width={120}
                height={120}
                priority
                className="h-11 md:h-12 w-auto"
              />
            </Link>
          </div>

          {/* Sağ nav linkleri + CTA */}
          <div className="hidden md:flex items-center gap-8">
            {CONFIG.navLinks.slice(2).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[11px] tracking-[0.18em] uppercase transition-opacity duration-300 hover:opacity-60 font-bold"
                style={{ fontFamily: "var(--font-sans)", color: textColor }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={CONFIG.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-[11px] tracking-widest uppercase font-bold transition-all duration-300 hover:opacity-85"
              style={{
                fontFamily: "var(--font-sans)",
                backgroundColor: scrolled ? "var(--accent)" : "transparent",
                color: scrolled ? "var(--char)" : "#ffffff",
                border: scrolled ? "none" : "1.5px solid rgba(255,255,255,0.4)",
              }}
            >
              {CONFIG.ctaMetin}
            </a>
          </div>

          {/* Mobil hamburger */}
          <button
            className="md:hidden ml-auto flex flex-col gap-[5px] p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü Aç"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-6 h-[1.5px] transition-all duration-300 origin-center"
                style={{
                  backgroundColor: textColor,
                  transform: i === 0 && menuOpen ? "rotate(45deg) translateY(6.5px)"
                    : i === 2 && menuOpen ? "rotate(-45deg) translateY(-6.5px)"
                    : "none",
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobil overlay */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-500"
        style={{
          backgroundColor: "var(--char)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
        }}
      >
        <nav className="flex flex-col items-center gap-8">
          {CONFIG.navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="transition-all duration-300"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--paper)",
                fontSize: "clamp(2rem, 8vw, 3.5rem)",
                fontStyle: "italic",
                transitionDelay: `${i * 55}ms`,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(16px)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={CONFIG.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-8 py-3 rounded-full text-[11px] tracking-widest uppercase font-bold"
            style={{
              fontFamily: "var(--font-sans)",
              color: "var(--char)",
              backgroundColor: "var(--accent)",
              transitionDelay: `${CONFIG.navLinks.length * 55}ms`,
            }}
          >
            {CONFIG.ctaMetin}
          </a>
        </nav>
      </div>
    </>
  );
}
