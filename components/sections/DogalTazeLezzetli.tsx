"use client";

import { useEffect, useRef } from "react";

const IMAGES = [
  { src: "/dogaltazelezzetli/dogal-clean.png", cls: "dtl-img-a", alt: "Izgara Sefası doğal ürünler" },
  { src: "/dogaltazelezzetli/taze-clean.png", cls: "dtl-img-b", alt: "Izgara Sefası taze lezzetler" },
  { src: "/dogaltazelezzetli/lezzetli-clean.png", cls: "dtl-img-c", alt: "Izgara Sefası lezzetli tabaklar" },
];

export default function DogalTazeLezzetli() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>(".dtl-orbit"));
    const onMove = (event: MouseEvent) => {
      const rect = root.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cards.forEach((card, index) => {
        const depth = [34, -28, 22][index] ?? 20;
        card.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
    };
    const reset = () => cards.forEach((card) => { card.style.transform = "translate3d(0, 0, 0)"; });

    root.addEventListener("mousemove", onMove);
    root.addEventListener("mouseleave", reset);
    return () => {
      root.removeEventListener("mousemove", onMove);
      root.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <section ref={rootRef} className="dtl-section">
      <style>{`
        .dtl-section {
          position: relative;
          min-height: 100svh;
          overflow: hidden;
          display: flex;
          align-items: center;
          padding: clamp(5rem, 9vh, 8rem) clamp(1rem, 4vw, 3rem);
        }
        .dtl-inner {
          position: relative;
          z-index: 1;
          width: min(1200px, 100%);
          min-height: clamp(560px, 70vw, 760px);
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .dtl-title {
          position: relative;
          z-index: 8;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(0.05rem, 0.45vw, 0.35rem);
          text-align: center;
          pointer-events: none;
        }
        .dtl-title span {
          display: block;
          font-family: var(--font-display), serif;
          font-size: clamp(4.2rem, 12vw, 12rem);
          font-weight: 500;
          font-style: italic;
          line-height: 0.9;
          color: var(--paper);
          text-shadow: 0 18px 60px rgba(0,0,0,0.48);
        }
        .dtl-title span:nth-child(2) { color: var(--accent); }
        .dtl-orbit {
          position: absolute;
          z-index: 5;
          width: clamp(190px, 24vw, 340px);
          aspect-ratio: 1 / 1;
          transition: transform 0.5s cubic-bezier(.2,.8,.2,1);
          filter: drop-shadow(0 28px 42px rgba(0,0,0,0.45));
        }
        .dtl-orbit img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          animation: dtl-float 5s ease-in-out infinite;
          will-change: transform;
        }
        /* float orbit'te DEĞİL img'de → mouse-parallax (orbit transform) ile çakışmaz */
        .dtl-img-a img { animation-duration: 5s; }
        .dtl-img-b img { animation-duration: 6.4s; animation-delay: 0.5s; }
        .dtl-img-c img { animation-duration: 5.6s; animation-delay: 0.9s; }
        @keyframes dtl-float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-28px); }
        }
        /* merkezden uzaklaştırıldı — başlık ortada nefes alsın */
        .dtl-img-a { top: -3%; left: -10%; }
        .dtl-img-b { top: 5%; right: -11%; width: clamp(230px, 28vw, 410px); }
        .dtl-img-c { left: -8%; bottom: -4%; width: clamp(190px, 23vw, 330px); }
        @media (max-width: 900px) {
          .dtl-inner { min-height: 700px; }
          .dtl-title span { font-size: clamp(3.7rem, 18vw, 8rem); }
          .dtl-img-a { top: 0%; left: -5%; }
          .dtl-img-b { top: 8%; right: -5%; }
          .dtl-img-c { left: -3%; bottom: 0%; }
        }
        @media (max-width: 560px) {
          .dtl-inner { min-height: 620px; }
          .dtl-orbit { width: 170px; }
          .dtl-img-b { width: 175px; }
          .dtl-img-c { width: 145px; }
        }
      `}</style>

      <div className="dtl-inner">
        {IMAGES.map((image) => (
          <div key={image.src} className={`dtl-orbit ${image.cls}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} alt={image.alt} loading="lazy" />
          </div>
        ))}

        <h2 className="dtl-title" aria-label="Doğal taze lezzetli">
          <span>doğal.</span>
          <span>taze.</span>
          <span>lezzetli.</span>
        </h2>
      </div>
    </section>
  );
}
