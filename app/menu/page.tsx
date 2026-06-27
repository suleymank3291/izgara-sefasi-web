"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CONFIG from "@/lib/config";

type Urun = { ad: string; fiyat?: string; not?: string };
type Kategori = "Izgara" | "İçecekler" | "Tatlılar";

const MENU: Record<Kategori, Urun[]> = {
  Izgara: [
    { ad: "Köfte", not: "Tam Porsiyon", fiyat: "490" },
    { ad: "Köfte", not: "Yarım Porsiyon", fiyat: "425" },
    { ad: "Köfte", not: "Bir Buçuk Porsiyon", fiyat: "600" },
    { ad: "Çiğer Şiş", not: "Tam Porsiyon", fiyat: "590" },
    { ad: "Çiğer Şiş", not: "Yarım Porsiyon", fiyat: "500" },
    { ad: "Çiğer Şiş", not: "Bir Buçuk Porsiyon", fiyat: "680" },
    { ad: "Tavuk Kanat", not: "Tam Porsiyon", fiyat: "520" },
    { ad: "Tavuk Kanat", not: "Bir Buçuk Porsiyon", fiyat: "650" },
    { ad: "Tavuk But Şiş", not: "Tam Porsiyon", fiyat: "450" },
    { ad: "Tavuk But Şiş", not: "Bir Buçuk Porsiyon", fiyat: "550" },
  ],
  İçecekler: [
    { ad: "Ayran", not: "Geleneksel", fiyat: "60" },
    { ad: "Şalgam", not: "Acılı / Acısız", fiyat: "70" },
    { ad: "Kutu İçecek", not: "Kola, Fanta, Soda", fiyat: "80" },
    { ad: "Su", not: "Şişe", fiyat: "25" },
    { ad: "Çay", not: "Demli", fiyat: "35" },
  ],
  Tatlılar: [
    { ad: "Künefe", not: "Antep fıstıklı", fiyat: "220" },
    { ad: "Sütlaç", not: "Fırın", fiyat: "160" },
    { ad: "Baklava", not: "Porsiyon", fiyat: "180" },
  ],
};

const KATEGORILER = Object.keys(MENU) as Kategori[];

const KATEGORI_BILGI: Record<Kategori, { etiket: string; baslik: string; aciklama: string }> = {
  Izgara: {
    etiket: "Ocaktan sıcak",
    baslik: "Odun ateşinde ızgara",
    aciklama: "Köfte, ciğer ve tavuk seçenekleri porsiyonlara göre hazırlanır.",
  },
  İçecekler: {
    etiket: "Sofraya eşlik",
    baslik: "Soğuk ve klasik içecekler",
    aciklama: "Izgaranın yanına ferah, net ve tanıdık seçenekler.",
  },
  Tatlılar: {
    etiket: "Son dokunuş",
    baslik: "Tatlı kapanışlar",
    aciklama: "Yemek sonrası paylaşmalık klasikler.",
  },
};

function grupla(urunler: Urun[]) {
  return urunler.reduce<Array<{ ad: string; secenekler: Urun[] }>>((liste, urun) => {
    const grup = liste.find((item) => item.ad === urun.ad);

    if (grup) {
      grup.secenekler.push(urun);
      return liste;
    }

    return [...liste, { ad: urun.ad, secenekler: [urun] }];
  }, []);
}

export default function MenuSayfasi() {
  const [aktif, setAktif] = useState<Kategori>("Izgara");

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("kategori");
    if (value && KATEGORILER.includes(value as Kategori)) setAktif(value as Kategori);
  }, []);
  const aktifBilgi = KATEGORI_BILGI[aktif];
  const tekKart = aktif !== "Izgara";
  const aktifGruplar = useMemo(() => {
    if (aktif === "Izgara") return grupla(MENU[aktif]);
    return [{ ad: aktif, secenekler: MENU[aktif] }];
  }, [aktif]);

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen overflow-hidden px-5 pb-20 pt-28 md:px-8 md:pb-28 md:pt-36">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(229,93,19,0.16), transparent 28%), linear-gradient(180deg, rgba(8,5,4,0.12), rgba(8,5,4,0.64) 78%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl">
          <header className="mx-auto max-w-3xl text-center">
            <p
              className="mb-5 text-[10px] font-bold uppercase tracking-[0.42em]"
              style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}
            >
              Izgara Sefası · Menü
            </p>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--paper)",
                fontSize: "clamp(3.2rem, 8vw, 7rem)",
                fontWeight: 500,
                lineHeight: 0.96,
              }}
            >
              Sofranın <em style={{ color: "var(--accent)", fontStyle: "italic" }}>Ateşi</em>
            </h1>
            <p
              className="mx-auto mt-5 max-w-xl text-sm leading-7 md:text-base"
              style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.62)" }}
            >
              Odun ateşinden çıkan ana lezzetler, sade eşlikçiler ve tatlı kapanışlar.
            </p>
          </header>

          <div
            className="mx-auto mt-9 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border p-1 no-scrollbar"
            style={{
              borderColor: "rgba(245,238,226,0.13)",
              backgroundColor: "rgba(245,238,226,0.055)",
              boxShadow: "0 18px 60px rgba(0,0,0,0.22)",
            }}
          >
            {KATEGORILER.map((kategori) => {
              const on = kategori === aktif;
              return (
                <button
                  key={kategori}
                  type="button"
                  onClick={() => setAktif(kategori)}
                  className="h-11 rounded-full px-5 text-[11px] font-extrabold uppercase tracking-[0.18em] transition-colors duration-300"
                  style={{
                    fontFamily: "var(--font-sans)",
                    backgroundColor: on ? "var(--accent)" : "transparent",
                    color: on ? "var(--char)" : "rgba(245,238,226,0.78)",
                  }}
                >
                  {kategori}
                </button>
              );
            })}
          </div>

          <section className="mt-12">
            <div className="mx-auto max-w-2xl text-center">
              <p
                className="mb-3 text-[10px] font-bold uppercase tracking-[0.36em]"
                style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}
              >
                {aktifBilgi.etiket}
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--paper)",
                  fontSize: "clamp(1.55rem, 5.4vw, 4rem)",
                  fontWeight: 500,
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                {aktifBilgi.baslik}
              </h2>
              <p
                className="mx-auto mt-4 max-w-lg text-sm leading-7"
                style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.58)" }}
              >
                {aktifBilgi.aciklama}
              </p>
            </div>

            <div key={aktif} className={["mt-10 grid gap-5", tekKart ? "mx-auto max-w-2xl" : "md:grid-cols-2"].join(" ")}>
              {aktifGruplar.map((grup, grupIndex) => (
                <article
                  key={grup.ad}
                  className="menu-card rounded-[2rem] p-5 transition-transform duration-300 md:p-6"
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(245,238,226,0.08), rgba(245,238,226,0.035)), rgba(26,20,17,0.74)",
                    border: "1px solid rgba(245,238,226,0.12)",
                    boxShadow: "0 22px 70px rgba(0,0,0,0.24)",
                    animation: `menu-in 0.5s ease ${grupIndex * 0.05}s both`,
                  }}
                >
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--paper)",
                          fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                          fontWeight: 600,
                          lineHeight: 1,
                        }}
                      >
                        {grup.ad}
                      </h3>
                      <p
                        className="mt-2 text-xs font-bold uppercase tracking-[0.18em]"
                        style={{ fontFamily: "var(--font-sans)", color: "rgba(229,93,19,0.9)" }}
                      >
                        {tekKart ? aktifBilgi.etiket : aktif}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    {grup.secenekler.map((urun, i) => (
                      <div
                        key={`${urun.ad}-${urun.not}-${i}`}
                        className="grid min-h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-4 py-3"
                        style={{ backgroundColor: "rgba(10,7,5,0.26)" }}
                      >
                        <div className="min-w-0">
                          <p
                            className="truncate text-sm font-bold"
                            style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.84)" }}
                          >
                            {tekKart ? urun.ad : urun.not || "Güncel seçenek"}
                          </p>
                          {tekKart && urun.not && (
                            <p
                              className="mt-0.5 truncate text-xs"
                              style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.48)" }}
                            >
                              {urun.not}
                            </p>
                          )}
                        </div>

                        {urun.fiyat ? (
                          <div className="flex items-baseline gap-1 tabular-nums">
                            <span
                              style={{
                                fontFamily: "var(--font-sans)",
                                color: "var(--accent)",
                                fontSize: "clamp(1.08rem, 2vw, 1.35rem)",
                                fontWeight: 900,
                                lineHeight: 1,
                              }}
                            >
                              {urun.fiyat}
                            </span>
                            <span
                              className="text-sm font-bold"
                              style={{ fontFamily: "var(--font-sans)", color: "rgba(229,93,19,0.82)" }}
                            >
                              ₺
                            </span>
                          </div>
                        ) : (
                          <span
                            className="text-right text-xs font-extrabold uppercase tracking-[0.12em]"
                            style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.52)" }}
                          >
                            Güncel
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div
            className="mt-10 flex flex-col gap-4 rounded-[1.75rem] border px-5 py-5 md:flex-row md:items-center md:justify-between md:px-7"
            style={{
              borderColor: "rgba(245,238,226,0.12)",
              backgroundColor: "rgba(245,238,226,0.045)",
            }}
          >
            <p
              className="max-w-2xl text-sm leading-7"
              style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.55)" }}
            >
              Fiyatlar güncel menüye göre değişebilir. Rezervasyon ve sipariş için{" "}
              <a
                href={CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold"
                style={{ color: "var(--accent)" }}
              >
                {CONFIG.instagramHandle}
              </a>
              .
            </p>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/iletisim"
                className="inline-flex h-11 items-center justify-center rounded-full border px-5 text-[11px] font-extrabold uppercase tracking-[0.18em]"
                style={{
                  fontFamily: "var(--font-sans)",
                  color: "var(--paper)",
                  borderColor: "rgba(245,238,226,0.2)",
                }}
              >
                İletişim
              </Link>
              <a
                href={CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full px-5 text-[11px] font-extrabold uppercase tracking-[0.18em]"
                style={{
                  fontFamily: "var(--font-sans)",
                  backgroundColor: "var(--accent)",
                  color: "var(--char)",
                }}
              >
                Yol tarifi
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style>{`
        @keyframes menu-in {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (hover: hover) {
          .menu-card:hover {
            transform: translateY(-3px);
            border-color: rgba(229,93,19,0.42) !important;
          }
        }
      `}</style>
    </>
  );
}
