"use client";

/*
  Hero — Izgara Sefası · pin-scroll açılış sahnesi
  Mekanik: ScrollTrigger pin + scrub. Kaydırınca adam YUKARI, tabak AŞAĞI
  kadrajdan çıkar; ortada başlık reveal olur; logo adamla yukarı süzülüp
  navbar slotuna oturur ve ayni fixed eleman olarak navbar logosu kalir.
  Konumlama useTune ile ayarlanır (?tune) — prod'da CSS var fallback'leri devrede.
*/

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CONFIG from "@/lib/config";
import { useTune } from "@/components/dev/useTune";

gsap.registerPlugin(ScrollTrigger);

const SMOKE = "/hero/smoke-white.png";
const SMOKE_DELAYS = [-6, -13] as const;

export default function Hero() {
  const root     = useRef<HTMLDivElement>(null);
  const adamRef  = useRef<HTMLDivElement>(null);
  const tabakRef = useRef<HTMLDivElement>(null);
  const logoRef  = useRef<HTMLAnchorElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const leftWordRef = useRef<HTMLDivElement>(null);
  const rightWordRef = useRef<HTMLDivElement>(null);

  const t = useTune("hero", {
    adamW:       { value: 465, min: 300, max: 920,  step: 5,   unit: "px", css: "--h-adam-w",      label: "Adam en" },
    adamTop:     { value: -4,  min: -22, max: 22,   step: 0.5, unit: "vh", css: "--h-adam-top",    label: "Adam üst" },
    logoW:       { value: 150, min: 60,  max: 320,  step: 2,   unit: "px", css: "--h-logo-w",      label: "Logo en (resting)" },
    logoTop:     { value: 42,  min: 28,  max: 78,   step: 0.5, unit: "vh", css: "--h-logo-top",    label: "Logo üst (resting)" },
    logoNavTop:  { value: 40,  min: 8,   max: 120,  step: 1,   unit: "px", css: "",                label: "Logo → navbar Y" },
    logoNavH:    { value: 41,  min: 24,  max: 90,   step: 1,   unit: "px", css: "",                label: "Logo → navbar yük." },
    tabakW:      { value: 600, min: 300, max: 1000, step: 5,   unit: "px", css: "--h-tabak-w",     label: "Tabak en" },
    tabakBottom: { value: -19, min: -32, max: 20,   step: 0.5, unit: "vh", css: "--h-tabak-bottom",label: "Tabak alt" },
    pinLen:      { value: 70,  min: 45,  max: 180,  step: 5,   unit: "%",  css: "",                label: "Pin uzunluğu" },
  });

  useGSAP(() => {
    const adam = adamRef.current, tabak = tabakRef.current;
    const logo = logoRef.current, title = titleRef.current;
    const leftWord = leftWordRef.current, rightWord = rightWordRef.current;
    const smoke = root.current?.querySelector<HTMLElement>("[data-hero-smoke]");
    if (!adam || !tabak || !smoke || !logo || !title || !leftWord || !rightWord || !root.current) return;

    // TUNE modunda animasyon/ScrollTrigger KURMA → elemanlar resting'te sabit kalır,
    // slider'lar yalnız CSS var konumlarını değiştirir (centering CSS translateX ile).
    if (t.active) return;

    // Centering GSAP üzerinden (CSS translate KULLANMA → transform çakışır)
    gsap.set([adam, tabak, logo], { xPercent: -50 });
    gsap.set(smoke, { opacity: 1 });
    gsap.set(title, { xPercent: -50, yPercent: -50 });
    gsap.set([leftWord, rightWord], { yPercent: -50, opacity: 0.92 });

    const build = () => {
      const vh = window.innerHeight;
      // ÖLÇME YOK: getBoundingClientRect, logo görseli geç yüklenince height=0 verir →
      // travel kısa hesaplanır → logo navbar'a varmadan durur (gerçek Chrome'da görülen hata).
      // Logo yolunu CSS değerlerinden DETERMİNİSTİK hesapla (görsel yüklemesinden bağımsız).
      const LOGO_AR = 680 / 677;                          // logo cutout oranı (w/h)
      const logoH = t.values.logoW / LOGO_AR;             // resting yükseklik (px)
      const logoCenterY = (t.values.logoTop / 100) * vh + logoH / 2;
      const travel = t.values.logoNavTop - logoCenterY;   // negatif = yukarı
      const scale  = t.values.logoNavH / logoH;

      // Logo, adamla ayni hizda (yapisik blok) cikar; navbara oturunca pin kisa sure sonra acilir.
      const adamDist = vh * 1.05;
      const logoDur = Math.min(0.44, (0.45 * Math.abs(travel)) / adamDist);
      const releasePad = 0.035;
      const dockTime = logoDur;
      const wordTravel = Math.max(window.innerWidth * 0.72, 520);

      let lastDocked = false;
      const publishDocked = (docked: boolean) => {
        if (lastDocked === docked) return;
        lastDocked = docked;
        document.documentElement.dataset.heroLogoDocked = docked ? "true" : "false";
        window.dispatchEvent(new CustomEvent("hero-logo-docked", { detail: { docked } }));
      };
      publishDocked(false);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=" + t.values.pinLen + "%",
          pin: true,
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      });

      tl.to(adam,  { y: travel, ease: "none", duration: logoDur }, 0)
        .to(tabak, { y: -travel, ease: "none", duration: logoDur }, 0)
        .to(smoke, { opacity: 0.34, ease: "none", duration: logoDur }, 0)
        .to(leftWord, { x: -wordTravel, opacity: 0, ease: "none", duration: logoDur }, 0)
        .to(rightWord, { x: wordTravel, opacity: 0, ease: "none", duration: logoDur }, 0)
        .to(logo,  { y: travel, scale, ease: "none", duration: logoDur }, 0)
        .to(adam,  { y: -adamDist, ease: "none", duration: releasePad }, dockTime)
        .to(tabak, { y:  vh * 1.05, ease: "none", duration: releasePad }, dockTime)
        .to(smoke, { opacity: 0, ease: "none", duration: releasePad }, dockTime)
        .fromTo(title,
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, ease: "power2.out", duration: Math.min(0.09, logoDur * 0.45) }, logoDur * 0.32);

      tl.eventCallback("onUpdate", () => publishDocked(tl.time() >= dockTime - 0.002));
    };

    build();

    // Geç yüklenen görseller trigger ölçümünü kaydırır → load sonrası refresh
    const imgs = Array.from(root.current.querySelectorAll("img"));
    let pending = imgs.filter((i) => !i.complete).length;
    if (pending === 0) {
      ScrollTrigger.refresh();
    } else {
      imgs.forEach((i) => {
        if (!i.complete)
          i.addEventListener("load", () => { if (--pending === 0) ScrollTrigger.refresh(); }, { once: true });
      });
    }

    return () => {
      document.documentElement.dataset.heroLogoDocked = "false";
      window.dispatchEvent(new CustomEvent("hero-logo-docked", { detail: { docked: false } }));
    };
  }, { scope: root, dependencies: [t.active] });

  return (
    <>
      <style>{`
        @keyframes hero-smoke {
          0%   { opacity: 0;   transform: translateY(120px) scale(0.94); }
          42%  { opacity: 0.95; transform: translateY(10px) scale(1); }
          100% { opacity: 0;   transform: translateY(-120px) scale(1.05); }
        }
      `}</style>

      <section
      ref={root}
      className="relative w-full h-screen overflow-clip"
    >
      {/* Arkaplan: global .site-bg (fixed kömür+kıvılcım). Hero TAMAMEN şeffaf —
          ekstra vinyet YOK (global vinyetle üst üste binip alt section'la sınır yaratıyordu). */}

      <div
        ref={leftWordRef}
        aria-hidden="true"
        className="absolute top-[52%] left-[max(18px,4.4vw)] z-[8] pointer-events-none select-none uppercase leading-none whitespace-nowrap"
        style={{
          transform: t.active ? "translateY(-50%)" : undefined,
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(3.4rem, 11.2vw, 10rem)",
          fontWeight: 900,
          color: "var(--accent)",
        }}
      >
        IZGARA
      </div>
      <div
        ref={rightWordRef}
        aria-hidden="true"
        className="absolute top-[52%] right-[max(18px,4.4vw)] z-[8] pointer-events-none select-none uppercase leading-none whitespace-nowrap"
        style={{
          transform: t.active ? "translateY(-50%)" : undefined,
          fontFamily: "var(--font-sans)",
          fontSize: "clamp(3.4rem, 11.2vw, 10rem)",
          fontWeight: 900,
          color: "var(--paper)",
        }}
      >
        SEFASI
      </div>

      {/* Üst etiket — spaced caps */}
      <p className="absolute left-1/2 -translate-x-1/2 top-[13vh] z-[5] text-[10px] md:text-[11px] tracking-[0.45em] uppercase font-bold text-center whitespace-nowrap"
        style={{ fontFamily: "var(--font-sans)", color: "var(--muted-on-dark)" }}>
        {CONFIG.hero.ustEtiket}
      </p>


      {/* Tabak — alttan, aşağı çıkar */}
      <div ref={tabakRef} className="absolute z-[10]"
        style={{ left: "50%", bottom: "var(--h-tabak-bottom, -19vh)", width: "min(var(--h-tabak-w, 600px), 92vw)", transform: t.active ? "translateX(-50%)" : undefined }}>
        <div data-hero-smoke className="absolute left-1/2 bottom-[58%] z-[2] w-[76%] -translate-x-1/2 pointer-events-none">
          {SMOKE_DELAYS.map((delay) => (
            <img
              key={delay}
              src={SMOKE}
              alt=""
              width={635}
              height={826}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 0,
                bottom: 0,
                width: "100%",
                height: "auto",
                maxWidth: "none",
                opacity: 0,
                animation: "hero-smoke 14s linear infinite",
                animationDelay: delay + "s",
                filter: "none",
              }}
            />
          ))}
        </div>
        <Image src={CONFIG.hero.tabak} alt="" width={1000} height={1000} priority sizes="92vw" className="relative z-[1] w-full h-auto" />
      </div>

      {/* Başlık — ortada reveal */}
      <div ref={titleRef} className="absolute z-[15] text-center px-6 w-full max-w-[90vw]"
        style={{ left: "50%", top: "50%", opacity: 0 }}>
        <h1 className="leading-[1.0]"
          style={{ fontFamily: "var(--font-display)", color: "var(--paper)", fontSize: "clamp(3rem, 9vw, 7.5rem)", fontWeight: 500 }}>
          <span className="block">{CONFIG.hero.baslik}</span>
          <span className="block italic" style={{ color: "var(--accent)" }}>{CONFIG.hero.vurgu}</span>
        </h1>
      </div>

      {/* Adam — üstten, yukarı çıkar */}
      <div ref={adamRef} className="absolute z-[20]"
        style={{ left: "50%", top: "var(--h-adam-top, -4vh)", width: "min(var(--h-adam-w, 465px), 90vw)", transform: t.active ? "translateX(-50%)" : undefined }}>
        <Image src={CONFIG.hero.adam} alt={CONFIG.marka} width={941} height={1100} priority sizes="90vw" className="w-full h-auto" />
      </div>

        {t.panel}
      </section>

      {/* Logo — adamla yukari cikar, navbara oturur ve ayni eleman olarak kalir */}
      <a href="/" ref={logoRef} aria-label={CONFIG.marka} className="fixed z-[60] block"
        style={{ left: "50%", top: "var(--h-logo-top, 42vh)", width: "var(--h-logo-w, 150px)", transform: t.active ? "translateX(-50%)" : undefined }}>
        <Image src={CONFIG.hero.logo} alt={CONFIG.marka} width={400} height={400} priority sizes="320px" className="w-full h-auto" />
      </a>
    </>
  );
}
