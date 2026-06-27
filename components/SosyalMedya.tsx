"use client";

import { useEffect, useRef, useState } from "react";
import CONFIG from "@/lib/config";

const IS_PLACEHOLDER = CONFIG.sosyalMedya.videolar.length === 0;
const BASE_SLIDES = IS_PLACEHOLDER
  ? CONFIG.sosyalMedya.placeholderRenkler
  : CONFIG.sosyalMedya.videolar;
const SLIDES = IS_PLACEHOLDER
  ? BASE_SLIDES
  : Array.from({ length: 4 }, () => BASE_SLIDES).flat();
const TOTAL = SLIDES.length;
const LABELS = CONFIG.sosyalMedya.yazılar;

function virtualRel(real: number, current: number, total: number) {
  const mod = ((current % total) + total) % total;
  const offset = real - mod;
  const normalized = ((offset % total) + total) % total;
  return normalized > total / 2 ? normalized - total : normalized;
}

function getTransform(
  index: number,
  current: number,
  total: number,
  centerVw: number,
  sideVw: number,
  gapVw: number
) {
  const rel = virtualRel(index, current, total);
  const abs = Math.abs(rel);
  const sign = Math.sign(rel);
  if (abs === 0) return "translateX(-50%)";
  const offset = sign * (abs * (sideVw + gapVw) + (centerVw - sideVw) / 2);
  return `translateX(calc(-50% + ${offset}vw))`;
}

function VideoFrame({
  slide,
  active,
  videoRef,
  onEnded,
}: {
  slide: string;
  active: boolean;
  videoRef?: React.RefCallback<HTMLVideoElement>;
  onEnded?: () => void;
}) {
  if (IS_PLACEHOLDER) {
    return (
      <div
        className="flex h-full w-full items-center justify-center"
        style={{
          background:
            `radial-gradient(circle at 50% 38%, rgba(229,93,19,0.32), transparent 34%), ${slide}`,
        }}
      >
        <div
          className="flex items-center justify-center rounded-full"
          style={{
            width: active ? 62 : 42,
            height: active ? 62 : 42,
            border: "1px solid rgba(245,238,226,0.28)",
            color: active ? "var(--paper)" : "rgba(245,238,226,0.5)",
            transition: "all 400ms ease",
          }}
        >
          <span style={{ marginLeft: 3, fontSize: active ? 22 : 16 }}>▶</span>
        </div>
      </div>
    );
  }

  return (
    <video
      ref={videoRef}
      src={slide}
      muted
      playsInline
      autoPlay={active}
      preload={active ? "auto" : "metadata"}
      onEnded={onEnded}
      className="h-full w-full object-cover select-none pointer-events-none"
    />
  );
}

function Carousel() {
  const [current, setCurrent] = useState(Math.floor(TOTAL / 2));
  const [mounted, setMounted] = useState(false);
  const [dims, setDims] = useState({ center: 18, side: 12.5, gap: 1.2 });
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const dragStart = useRef(0);
  const dragging = useRef(false);
  const touchStart = useRef(0);
  const wheelLock = useRef(false);

  useEffect(() => {
    setMounted(true);

    const updateDims = () => {
      if (window.innerWidth < 640) {
        setDims({ center: 66, side: 46, gap: 2.8 });
      } else if (window.innerWidth < 1024) {
        setDims({ center: 34, side: 25, gap: 1.8 });
      } else {
        setDims({ center: 18, side: 12.5, gap: 1.2 });
      }
    };

    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  useEffect(() => {
    if (IS_PLACEHOLDER || !mounted) return;
    const active = ((current % TOTAL) + TOTAL) % TOTAL;

    requestAnimationFrame(() => {
      videoRefs.current.forEach((video, index) => {
        if (!video) return;
        if (index === active) {
          video.currentTime = 0;
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      });
    });
  }, [current, mounted]);

  const go = (dir: number) => setCurrent((value) => value + dir);

  const handleWheel = (event: React.WheelEvent) => {
    if (Math.abs(event.deltaX) <= 8 || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    if (wheelLock.current) return;
    wheelLock.current = true;
    go(event.deltaX > 0 ? 1 : -1);
    setTimeout(() => { wheelLock.current = false; }, 650);
  };

  const labelHeight = 44;

  if (!mounted) {
    return <div className="h-[520px] md:h-[620px]" />;
  }

  return (
    <div
      className="relative w-full overflow-visible touch-pan-y"
      style={{
        height: `calc(${(dims.center * 16) / 9}vw + ${labelHeight}px)`,
        minHeight: 460,
        userSelect: "none",
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "touch") return;
        dragging.current = true;
        dragStart.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (event.pointerType === "touch" || !dragging.current) return;
        dragging.current = false;
        const diff = dragStart.current - event.clientX;
        if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
      }}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        const diff = touchStart.current - event.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
      }}
      onWheel={handleWheel}
    >
      {SLIDES.map((slide, index) => {
        const rel = virtualRel(index, current, TOTAL);
        const absRel = Math.abs(rel);
        const isCenter = rel === 0;
        const isBuffer = absRel === 4;
        const visible = absRel <= 3;

        return (
          <article
            key={`${slide}-${index}`}
            className="absolute flex flex-col items-center gap-3"
            style={{
              left: "50%",
              bottom: 0,
              width: isCenter ? `${dims.center}vw` : `${dims.side}vw`,
              transform: getTransform(index, current, TOTAL, dims.center, dims.side, dims.gap),
              transition: isBuffer
                ? "none"
                : "transform 500ms cubic-bezier(0.25,1,0.5,1), opacity 400ms ease, width 400ms ease",
              opacity: isBuffer ? 0 : visible ? (isCenter ? 1 : absRel === 1 ? 0.72 : 0.38) : 0,
              pointerEvents: visible ? "auto" : "none",
              cursor: isCenter ? "default" : "pointer",
              zIndex: isCenter ? 30 : 20 - absRel,
            }}
            onClick={() => !isCenter && setCurrent((value) => value + virtualRel(index, value, TOTAL))}
          >
            <div
              className="relative w-full overflow-hidden border"
              style={{
                aspectRatio: "9/16",
                borderRadius: isCenter ? "1.15rem" : "0.95rem",
                borderColor: isCenter ? "rgba(229,93,19,0.84)" : "rgba(229,93,19,0.3)",
                backgroundColor: "rgba(26,20,17,0.82)",
                boxShadow: isCenter
                  ? "0 26px 76px rgba(0,0,0,0.52), 0 0 42px rgba(229,93,19,0.18)"
                  : "0 8px 24px rgba(0,0,0,0.22)",
                transition: "box-shadow 400ms ease, border-color 400ms ease, border-radius 400ms ease",
              }}
            >
              <VideoFrame
                slide={slide}
                active={isCenter}
                videoRef={IS_PLACEHOLDER ? undefined : (node) => { videoRefs.current[index] = node; }}
                onEnded={isCenter && !IS_PLACEHOLDER ? () => go(1) : undefined}
              />
              {!isCenter && <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }} />}
            </div>

            <span
              className="max-w-full truncate text-center text-[10px] font-bold uppercase tracking-[0.22em]"
              style={{
                fontFamily: "var(--font-sans)",
                color: isCenter ? "var(--accent)" : "rgba(245,238,226,0.45)",
                lineHeight: `${labelHeight}px`,
                opacity: isCenter ? 1 : 0.45,
                transition: "opacity 400ms ease, color 400ms ease",
              }}
            >
              {LABELS[index % LABELS.length]}
            </span>
          </article>
        );
      })}
    </div>
  );
}

export default function SosyalMedya() {
  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">

      <div className="relative z-10 mx-auto mb-12 max-w-7xl text-center md:mb-16">
        <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.45em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
          Sosyal Medya
        </p>
        <h2 className="mx-auto max-w-5xl leading-[0.95]" style={{ fontFamily: "var(--font-display)", color: "var(--paper)", fontSize: "clamp(3rem, 7vw, 7rem)", fontWeight: 500 }}>
          Bizi sosyal medyadan takip edebilirsiniz
        </h2>
        <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-full px-7 py-3 text-[11px] font-bold uppercase tracking-[0.22em] transition-opacity hover:opacity-80" style={{ fontFamily: "var(--font-sans)", backgroundColor: "var(--accent)", color: "var(--char)" }}>
          Instagram
        </a>
      </div>

      <div className="relative z-10 -mx-5 md:-mx-8">
        <Carousel />
      </div>
    </section>
  );
}
