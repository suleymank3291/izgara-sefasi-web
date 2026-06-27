"use client";

/*
  Hakkımızda — Izgara Sefası
  Şeffaf section'lar (global .site-bg kömür+kıvılcım her yerde görünür).
  İki bölüm: Şefimiz (Sefa Okyay Kılıç / MasterChef) + Mekânımız.
*/

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

/* ─── Bölüm — görsel + metin (yön prop'a göre) ─── */
function Bolum({
  reverse = false,
  src,
  alt,
  etiket,
  baslikDuz,
  baslikVurgu,
  children,
}: {
  reverse?: boolean;
  src: string;
  alt: string;
  etiket: string;
  baslikDuz: string;
  baslikVurgu: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const img = ref.current!.querySelector(".hk-img");
    const text = ref.current!.querySelectorAll(".hk-txt");
    gsap.from(img, {
      x: reverse ? 60 : -60, opacity: 0, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 78%" },
    });
    gsap.from(text, {
      y: 32, opacity: 0, duration: 0.9, stagger: 0.1, ease: "power3.out",
      scrollTrigger: { trigger: ref.current, start: "top 72%" },
    });
  }, { scope: ref });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6">
      <div className={`container mx-auto max-w-6xl flex flex-col items-center gap-12 lg:gap-20 ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"}`}>

        {/* Görsel */}
        <div
          className="hk-img relative flex-shrink-0 overflow-hidden rounded-[2rem] w-full lg:w-auto"
          style={{
            width: "clamp(280px, 38vw, 460px)",
            height: "clamp(360px, 50vw, 580px)",
            boxShadow: "0 30px 80px -30px rgba(0,0,0,0.8)",
            border: "2px solid var(--accent)",
          }}
        >
          <Image src={src} alt={alt} fill sizes="(max-width:1024px) 90vw, 460px" className="object-cover" />
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(160deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)" }} />
        </div>

        {/* Metin */}
        <div className="flex-1 flex flex-col gap-6">
          <p className="hk-txt text-[10px] tracking-[0.5em] uppercase font-bold"
            style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
            {etiket}
          </p>
          <h2 className="hk-txt"
            style={{
              fontFamily: "var(--font-display)", color: "var(--paper)",
              fontSize: "clamp(2.3rem, 4.4vw, 3.8rem)", fontWeight: 400, lineHeight: 1.08,
            }}>
            {baslikDuz}{" "}
            <em style={{ fontStyle: "italic", color: "var(--accent)" }}>{baslikVurgu}</em>
          </h2>
          <div className="hk-txt" style={{ width: 44, height: 1.5, backgroundColor: "var(--accent)" }} />
          <div className="hk-txt"
            style={{
              fontFamily: "var(--font-sans)", color: "var(--muted-on-dark)",
              fontSize: "clamp(0.95rem, 1.1vw, 1.06rem)", lineHeight: 1.85,
              display: "flex", flexDirection: "column", gap: "1.15rem",
            }}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/* display italic vurgu — paragraf içi */
function D({ children }: { children: React.ReactNode }) {
  return (
    <em style={{ fontStyle: "italic", color: "var(--paper)", fontFamily: "var(--font-display)", fontSize: "1.12em", fontWeight: 400 }}>
      {children}
    </em>
  );
}

export default function HakkimizdaSayfasi() {
  return (
    <div>
      <Navbar />

      {/* Sayfa başlığı */}
      <section className="flex flex-col items-center text-center px-6"
        style={{ paddingTop: "clamp(9rem, 15vw, 13rem)", paddingBottom: "clamp(3rem, 6vw, 5rem)" }}>
        <p className="text-[10px] tracking-[0.5em] uppercase font-bold mb-5"
          style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
          Izgara Sefası · Ankara
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)", color: "var(--paper)",
            fontSize: "clamp(3.4rem, 8vw, 6.8rem)", fontWeight: 400,
            lineHeight: 1.02, letterSpacing: "-0.02em", marginBottom: "1.5rem",
          }}>
          Ateşin Ardındaki{" "}
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>Hikâye</em>
        </h1>
        <p style={{
          fontFamily: "var(--font-sans)", color: "var(--muted-on-dark)",
          fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)", lineHeight: 1.75, maxWidth: "540px",
        }}>
          Bir MasterChef tutkusunun, közün ve usta ellerin buluştuğu sofra.
        </p>
      </section>

      {/* Bölüm 1 — Şefimiz (Sefa) */}
      <Bolum
        src="/hakkimizda/sefa.jpg"
        alt="Sefa Okyay Kılıç — MasterChef Türkiye"
        etiket="Şefimiz"
        baslikDuz="MasterChef'ten"
        baslikVurgu="Ocağımıza"
      >
        <p>
          Markamıza adını veren <D>Sefa Okyay Kılıç</D>, mutfağa olan tutkusunu
          Gazi Üniversitesi Gastronomi ve Mutfak Sanatları'nda sağlam bir temele oturttu.
        </p>
        <p>
          <span style={{ color: "var(--accent)", fontWeight: 600 }}>MasterChef Türkiye</span> sahnesinde
          adını duyurdu, All Star kürsüsünde yeniden boy gösterdi; Londra'nın mutfaklarında
          Akdeniz lezzetlerini ateşle tanıştırdı.
        </p>
        <p>
          Bugün o birikimi Ankara'nın sofralarına taşıyor — <D>ocağın başında</D>, her tabakta
          aynı disiplin, aynı tutku.
        </p>
      </Bolum>

      {/* Slogan şeridi — dev band, global bg üstünde */}
      <section className="py-20 md:py-28 px-6 text-center">
        <p style={{
          fontFamily: "var(--font-display)", color: "var(--paper)",
          fontSize: "clamp(2rem, 5.5vw, 4.6rem)", fontWeight: 300,
          lineHeight: 1.1, letterSpacing: "-0.01em",
        }}>
          Köz, lezzet ve{" "}
          <em style={{ fontStyle: "italic", color: "var(--accent)" }}>sefa.</em>
        </p>
      </section>

      {/* Bölüm 2 — Mekânımız */}
      <Bolum
        reverse
        src="/hakkimizda/mekan.jpg"
        alt="Izgara Sefası — Mekân, Ankara"
        etiket="Mekânımız"
        baslikDuz="Ateşin Etrafında"
        baslikVurgu="Buluşma"
      >
        <blockquote style={{
          fontFamily: "var(--font-display)", fontStyle: "italic", fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)",
          fontWeight: 300, color: "var(--paper)", lineHeight: 1.55,
          borderLeft: "2px solid var(--accent)", paddingLeft: "1.25rem", margin: "0 0 0.4rem",
        }}>
          "Lezzet ateşte başlar, sofrada paylaşılır."
        </blockquote>
        <p>
          Mehmet Akif Ersoy'da, <D>Anadolu Bulvarı'nın</D> kalbinde; modern çizgileri
          sıcacık bir ocak ateşiyle buluşturan bir mekân.
        </p>
        <p>
          Camlı cephesi, sıcak ışığı ve <strong style={{ color: "var(--paper)", fontWeight: 700 }}>közün
          kokusuyla</strong> Izgara Sefası, şehrin yeni buluşma noktası.
        </p>
      </Bolum>

      <Footer />
    </div>
  );
}
