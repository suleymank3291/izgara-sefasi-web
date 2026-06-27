"use client";

/*
  UrunKategorileri — Ateşin Ana Lezzetleri
  Şeffaf (global .site-bg). Editorial büyük liste; hover'da köz-glow dolar,
  isim italic-accent'e döner. İmleç-takipli reveal: satıra gelince o kategorinin
  görseli imleci takip ederek belirir (soft glow ile).
  Görseller: /public/kategoriler/*.png
*/

import { useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const KATEGORILER = [
  { ad: "Köfte",         not: "Elde yoğrulur, közde mühürlenir", gorsel: "/kategoriler/kofte.png", menuLink: "/menu?kategori=Izgara" },
  { ad: "Tavuk Izgara",  not: "Marine edilmiş, ateşte ızgara",   gorsel: "/kategoriler/tavuk.png", menuLink: "/menu?kategori=Izgara" },
  { ad: "Ciğer",         not: "İnce dilim, yüksek ateş",         gorsel: "/kategoriler/ciger.png", menuLink: "/menu?kategori=Izgara" },
  { ad: "Özel Izgara",   not: "Şefin imza tabakları",            gorsel: "/kategoriler/ozel-izgara.png", menuLink: "/menu?kategori=Izgara" },
  { ad: "Yan Lezzetler", not: "Közlenmiş sebze ve mezeler",      gorsel: "/kategoriler/yan-lezzetler.png", menuLink: "/menu?kategori=Izgara" },
];

export default function UrunKategorileri() {
  const root = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(() => {
    gsap.from(".uk-head", {
      y: 36, opacity: 0, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 76%" },
    });
    gsap.from(".uk-row", {
      y: 44, opacity: 0, stagger: 0.09, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: root.current, start: "top 68%" },
    });

    // İmleç-takipli reveal (yalnız pointer:fine — masaüstü)
    const el = revealRef.current;
    if (!el || !window.matchMedia("(pointer:fine)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });
    const onMove = (e: MouseEvent) => { xTo(e.clientX); yTo(e.clientY); };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, { scope: root });

  return (
    <section ref={root} className="relative px-5 py-24 md:px-8 md:py-32" onMouseLeave={() => setActive(-1)}>

      {/* İmleç-takipli reveal görseli */}
      <div
        ref={revealRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[55] hidden overflow-visible md:block"
        style={{
          width: 340, height: 260, marginLeft: -170, marginTop: -130,
          borderRadius: 32,
          background: "radial-gradient(ellipse at center, rgba(229,93,19,0.18) 0%, rgba(229,93,19,0.09) 38%, rgba(26,20,17,0.02) 66%, transparent 78%)",
          filter: "drop-shadow(0 30px 55px rgba(0,0,0,0.5))",
          opacity: active >= 0 ? 1 : 0,
          scale: active >= 0 ? "1" : "0.9",
          transition: "opacity 0.3s ease, scale 0.3s ease",
        }}
      >
        <div
          className="absolute inset-8 rounded-full blur-2xl"
          style={{ backgroundColor: "rgba(229,93,19,0.18)", opacity: active >= 0 ? 1 : 0, transition: "opacity 0.3s ease" }}
        />
        {KATEGORILER.map((k, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={k.ad}
            src={k.gorsel}
            alt=""
            className="absolute inset-0 h-full w-full object-contain p-3"
            style={{
              opacity: active === i ? 1 : 0,
              transform: active === i ? "scale(1)" : "scale(0.94)",
              filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.42))",
              transition: "opacity 0.3s ease, transform 0.3s ease",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Başlık */}
        <div className="uk-head mb-14 md:mb-20 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.45em]"
              style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
              Menüden
            </p>
            <h2 className="leading-[0.95]"
              style={{ fontFamily: "var(--font-display)", color: "var(--paper)", fontSize: "clamp(2.6rem, 6vw, 5.5rem)", fontWeight: 400 }}>
              Ateşin{" "}
              <em style={{ fontStyle: "italic", color: "var(--accent)" }}>Ana Lezzetleri</em>
            </h2>
          </div>
          <Link href="/menu"
            className="group hidden md:inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] transition-opacity hover:opacity-70"
            style={{ fontFamily: "var(--font-sans)", color: "var(--paper)" }}>
            Tüm Menü
            <span className="transition-transform duration-300 group-hover:translate-x-1" style={{ color: "var(--accent)" }}>→</span>
          </Link>
        </div>

        {/* Liste */}
        <div style={{ borderBottom: "1px solid rgba(229,93,19,0.22)" }}>
          {KATEGORILER.map((k, i) => (
            <Link
              key={k.ad}
              href={k.menuLink}
              className="uk-row group relative block overflow-hidden"
              style={{ borderTop: "1px solid rgba(229,93,19,0.22)" }}
              onMouseEnter={() => setActive(i)}
            >
              <span className="absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
                style={{ background: "linear-gradient(90deg, rgba(229,93,19,0.18) 0%, rgba(229,93,19,0.04) 55%, transparent 100%)" }} />

              <div className="relative flex items-center justify-between gap-4 py-6 md:py-9">
                <div className="flex items-baseline gap-4 md:gap-8">
                  <span className="tabular-nums transition-colors duration-300"
                    style={{ fontFamily: "var(--font-sans)", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", color: "rgba(245,238,226,0.4)" }}>
                    0{i + 1}
                  </span>
                  <span className="uk-name transition-all duration-150 ease-out group-hover:translate-x-2"
                    style={{ fontFamily: "var(--font-display)", color: "var(--paper)", fontSize: "clamp(1.9rem, 4.5vw, 3.4rem)", fontWeight: 400, lineHeight: 1 }}>
                    {k.ad}
                  </span>
                </div>
                <div className="flex items-center gap-5">
                  <span className="hidden sm:block text-right transition-opacity duration-300"
                    style={{ fontFamily: "var(--font-sans)", fontSize: "0.85rem", color: "rgba(245,238,226,0.55)" }}>
                    {k.not}
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1"
                    style={{ border: "1.5px solid rgba(229,93,19,0.4)", color: "var(--accent)" }}>
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Link href="/menu"
          className="mt-10 inline-flex md:hidden items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
          Tüm Menü →
        </Link>
      </div>

      <style>{`
        .uk-row:hover .uk-name { color: var(--accent); font-style: italic; }
      `}</style>
    </section>
  );
}
