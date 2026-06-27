/* ═══════════════════════════════════════════════════════════════
   TEMPLATE CONFIG
   Yeni projede: bu dosyayı doldurmak yeterli.
   Her section component CONFIG'i buradan okur.
═══════════════════════════════════════════════════════════════ */
const CONFIG = {

  /* ─── Global ─── */
  marka:    "Izgara Sefası",
  slogan:   "Odun ateşinde ızgara — közün ve etin gerçek sefası.",
  sehir:    "Ankara",
  telefon:  "",
  whatsapp: "",
  adres:    "Mehmet Akif Ersoy Mah. Anadolu Bul. No:54/I, Yenimahalle / Ankara",
  saat:     "Her gün 11:00 – 21:30",
  instagram: "https://instagram.com/izgarasefasi",
  instagramHandle: "@izgarasefasi",
  googleMapsUrl:   "https://maps.app.goo.gl/EbyenE4mMJ1TAeBC7",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3057.6163249494016!2d32.76861157618514!3d39.972330082566934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d3496d35e00cd1%3A0x5d9d21c4ec076d9e!2sIzgara%20Sefas%C4%B1!5e0!3m2!1str!2str!4v1782590964577!5m2!1str!2str",
  email:    "",
  ctaLink:  "https://maps.app.goo.gl/EbyenE4mMJ1TAeBC7",
  ctaMetin: "Yol tarifi",

  navLinks: [
    { label: "Anasayfa",  href: "/" },
    { label: "Menümüz",   href: "/menu" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "İletişim",  href: "/iletisim" },
  ],

  /* ─── Hero ───────────────────────────────────────────────────
     Görsel eklenene kadar slaytlar renk bloğu olarak gösterilir.
     gorseller: [] bırakılırsa renk slaytları devreye girer.
  ─────────────────────────────────────────────────────────── */
  hero: {
    ustEtiket: "ODUN ATEŞİNDE • IZGARA",   /* spaced-caps üst etiket */
    baslik:    "Ateşle Buluşan",            /* reveal başlık — 1. satır */
    vurgu:     "Lezzet",                    /* italic accent kelime    */
    buton:     "Menüyü Keşfet",
    /* pin-scroll katman görselleri (İstasyon 1.5'ten temiz cutout'lar) */
    arkaplan: "/hero/bg.png",
    adam:     "/hero/adam.png",
    tabak:    "/hero/tabak.png",
    logo:     "/hero/logo.png",
  },

  /* ─── Karşılama ─────────────────────────────────────────── */
  karsilama: {
    etiket:  "Bölüm etiketi — Hikayemiz, Hakkımızda vb.",
    baslik:  "Başlık son satırında\nbir _italic vurgu kelimesiyle_ biter.",
    vurgu:   "biter.",
    metin:   "30-50 kelimelik marka hikayesi veya felsefesi buraya gelir. Samimi, doğal bir ton — misafiri karşılayan ilk gerçek paragraf.",
    donguRenkler: [
      "#2A2520", "#302820", "#28211A", "#342C22",
      "#2C2318", "#382E24", "#241E16", "#30271E",
    ],
  },

  /* ─── Müşteri Yorumları ─────────────────────────────────── */
  musteriYorumlari: {
    googleOrtalaması: 4.9,
    yorumSayisi: 200,
    googleYorumUrl: "https://maps.app.goo.gl/XXXXX",
    yorumlar: [
      { isim: "Müşteri Adı", sure: "X hafta önce", puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X ay önce",    puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X hafta önce", puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X ay önce",    puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X hafta önce", puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X ay önce",    puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X hafta önce", puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X ay önce",    puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X hafta önce", puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X ay önce",    puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X hafta önce", puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
      { isim: "Müşteri Adı", sure: "X ay önce",    puan: 5, yorum: "Gerçek Google yorumu buraya gelir — Google Maps'ten kopyala yapıştır. 20-50 kelime ideal uzunluk." },
    ],
  },

  /* ─── Sosyal Medya ─────────────────────────────────────── */
  sosyalMedya: {
    instagramHandle: "@izgarasefasi",
    instagramUrl: "https://instagram.com/izgarasefasi",
    yazılar: [
      "Ateşi yakıyoruz",
      "Çok yakında",
      "Izgara Sefası'na bekliyoruz",
    ],
    videolar: [
      "/sosyal-medya/reel-1-DVvn16wDN4Q.mp4",
      "/sosyal-medya/reel-2-DZzcS8WtY95.mp4",
      "/sosyal-medya/reel-3-DWb1RZ2Ivm7.mp4",
    ] as string[],
    placeholderRenkler: [
      "#1E1C19", "#2A2318", "#251F16", "#302820",
      "#28221A", "#342C20", "#221C14", "#2C2620",
    ],
  },

} as const;

export default CONFIG;
