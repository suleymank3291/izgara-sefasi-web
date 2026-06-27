import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import CONFIG from "@/lib/config";

/* ─── Fontlar ───────────────────────────────────────────────
   display → Fraunces: karakterli modern serif, italic vurgu imzası
             (premium steakhouse — zarif ama sıcak)
   sans    → DM Sans: etiketler, butonlar, body metin
─────────────────────────────────────────────────────────── */
const displayFont = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: CONFIG.marka,
  description: CONFIG.slogan,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body>
        {/* Global arkaplan — her sayfada aynı kömür+kıvılcım (site-bg) */}
        <div className="site-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
