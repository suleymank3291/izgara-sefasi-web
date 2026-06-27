"use client";

import { useEffect, useRef } from "react";

const ROWS = [
  { cls: "lb-bold" },
  { cls: "lb-semi" },
  { cls: "lb-md" },
  { cls: "lb-regular" },
];

export default function LezzetBekliyor() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const targets = Array.from(wrap.querySelectorAll<HTMLElement>(".lb-text, .lb-video"));
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    let cur = 0.5;
    let raf = 0;

    const tick = () => {
      const vh = window.innerHeight || 1;
      const r = wrap.getBoundingClientRect();
      const prog = clamp((vh - r.top) / (vh + r.height), 0, 1);
      cur += (prog - cur) * 0.12;
      const p = 25 - 50 * cur;
      targets.forEach((el) => { el.style.transform = `translateY(${p.toFixed(2)}%)`; });
      raf = Math.abs(prog - cur) > 0.0008 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    cur = clamp((window.innerHeight - wrap.getBoundingClientRect().top) / (window.innerHeight + wrap.getBoundingClientRect().height), 0, 1);
    tick();

    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="lb-section">
      <style>{`
        .lb-section {
          position: relative;
          min-height: 100svh;
          overflow: clip;
          display: flex;
          align-items: center;
          padding: clamp(4.5rem, 8vh, 8rem) 0 clamp(5rem, 10vh, 9rem);
          color: var(--paper);
          text-align: center;
        }
        .lb-container {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          padding: 0 clamp(1rem, 4vw, 3rem);
        }
        .lb-wrapper {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .lb-text {
          position: relative;
          margin: 0 0 -0.92rem;
          text-align: center;
          white-space: nowrap;
          line-height: 1.08;
          font-family: var(--font-display), serif;
          font-size: clamp(3rem, 8.1vw, 10.4rem);
          color: var(--paper);
          will-change: transform;
        }
        .lb-bold { font-weight: 700; z-index: 20; }
        .lb-semi { font-weight: 600; z-index: 0; color: rgba(245,238,226,0.86); }
        .lb-md { font-weight: 500; z-index: 0; color: rgba(245,238,226,0.78); }
        .lb-regular { font-weight: 400; z-index: 20; color: var(--accent); font-style: italic; }
        .lb-video-wrap {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
        }
        .lb-video {
          width: clamp(210px, 24vw, 430px);
          aspect-ratio: 9 / 14;
          overflow: hidden;
          border-radius: 24px;
          border: clamp(5px, 0.55vw, 8px) solid var(--accent);
          box-shadow: 0 28px 90px rgba(0,0,0,0.5), 0 0 42px rgba(229,93,19,0.22);
          will-change: transform;
        }
        .lb-video video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        @media (max-width: 767px) {
          .lb-section { min-height: 86svh; }
          .lb-text { font-size: 16vw; white-space: normal; margin-bottom: -0.35rem; }
          .lb-video { width: min(58vw, 300px); }
        }
      `}</style>

      <div className="lb-container">
        <div className="lb-wrapper" ref={wrapRef}>
          {ROWS.map((row) => (
            <div key={row.cls} className={`lb-text ${row.cls}`}>
              lezzet seni bekliyor
            </div>
          ))}

          <div className="lb-video-wrap" aria-hidden="true">
            <div className="lb-video">
              <video autoPlay muted loop playsInline>
                <source src="/flex/izgara-flex.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
