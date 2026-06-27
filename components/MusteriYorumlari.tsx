import CONFIG from "@/lib/config";

const yorumlar = [
  {
    isim: "AST",
    zaman: "4 dakika önce",
    etiket: "Akşam yemeği",
    metin:
      "Sefa Bey başta olmak üzere tüm çalışanların ilgisi, alakası ve hizmet kalitesi üst düzeydi. Menüde çok fazla çeşit yok; köfte, ciğer, tavuk kanat ve tavuk şiş var. Az sayıda ürün olması lezzeti artırmış. Herkese tavsiye ederim.",
  },
  {
    isim: "Şengül Eryılmaz",
    zaman: "20 dakika önce",
    etiket: "Akşam yemeği",
    metin:
      "İlgi, alaka ve yemekler çok güzeldi. Ürünlere göre fiyatlar makul. Deneyimlemek için geldim ve memnun kaldım. Teşekkürler.",
  },
  {
    isim: "Cansu Baydar",
    zaman: "25 dakika önce",
    etiket: "Köfte, kanat, but",
    metin:
      "Köfte, kanat ve but yedik. Hepsi çok lezzetliydi, çok beğendik. Mısır ve mantar dokunuşu da güzel ve farklıydı. Sefa Bey de çok ilgili davrandı. Tekrar geleceğimiz bir mekan.",
  },
  {
    isim: "Merve Ersoy",
    zaman: "1 saat önce",
    etiket: "Akşam yemeği",
    metin:
      "Mekan çok ferah. Yemeklerin tatları çok güzel; hepsini ayrı ayrı denedim. Yanlarında gelen istiridye mantarı ve mısır ikramları çok şık durmuştu, tatları enfesti. Temiz, hijyenik ve güler yüzlü bir ekip karşılıyor.",
  },
  {
    isim: "Furkan Genç",
    zaman: "3 saat önce",
    etiket: "Yerel Rehber",
    metin:
      "Izgara Sefası, Ankara'nın yeni gözde mekanlarından biri olmaya aday. Fiyatlar oldukça makul, lezzet gerçekten başarılı. Köfte ve ciğeri tercih ettik; Ankara'da kaliteli ciğer arayanlara kesinlikle tavsiye ederiz.",
  },
  {
    isim: "Tayfun L.",
    zaman: "4 saat önce",
    etiket: "Öğle yemeği",
    metin:
      "Eşimle birlikte geldik ve çok memnun kaldık. Köfte ve kanat tercih ettik; son derece lezzetliydi. Reçetelerin üzerine emek harcandığı belli. Sefa Şef de yanımıza gelip fikirlerimizi aldı, sağ olsun.",
  },
  {
    isim: "Rana Basalan",
    zaman: "17 saat önce",
    etiket: "Akşam yemeği",
    metin:
      "Bugün ilk ziyaretimizi gerçekleştirdik ama son olmayacak gibi. Her şey çok lezzetliydi. Tüm menüyü tatma fırsatı bulduk. Fiyatlar çok uygun, lezzet çok yüksek. Sefa Şef'in sıcak ilgisi de ayrıca sevindirdi.",
  },
  {
    isim: "Burak Erdem Varol",
    zaman: "21 saat önce",
    etiket: "Yerel Rehber",
    metin:
      "Bu zamana kadar yediğim en iyi kanattı diyebilirim. Ciğer çok lezzetli ve yumuşacıktı. Mekan ferah, temiz; ilgi muazzam. Batıkent'e yakınlığı, lezzetleri ve makul fiyatıyla tekrar ziyaret edeceğim.",
  },
  {
    isim: "Cem Gülhan",
    zaman: "1 gün önce",
    etiket: "Öğle yemeği",
    metin:
      "Menüdeki bütün lezzetleri tatma fırsatım oldu. Lezzet konusunda kesinlikle on numara. Yiyeceklerin yanında gelen istiridye mantarı mükemmel. Ankara'ya böyle güzel bir işletme kazandırdığı için teşekkürler.",
  },
  {
    isim: "Secret Services",
    zaman: "1 gün önce",
    etiket: "Akşam yemeği",
    metin:
      "Menü sade ve lezzetli. Hepsini denedik, özellikle tavuk but şiş çok iyi. Mekanın tavanı yüksek ve ferah, otoparkı var. Sefa Bey her gelenle ilgileniyor, fiyatlar da makul.",
  },
  {
    isim: "Hüseyin Eker",
    zaman: "1 gün önce",
    etiket: "Yerel Rehber",
    metin:
      "Köftesi aşırı lezzetli, ciğeri lokum gibi ve fevkalade güzeldi. Tabaktaki mısır ve mantar hoş bir ayrıntı. İkram salatası, baharatlı patatesi ve güleryüzlü hızlı servisiyle başarılı bir konsept.",
  },
  {
    isim: "İlknur Tozlu",
    zaman: "2 gün önce",
    etiket: "Öğle yemeği",
    metin:
      "Hizmet aldığım bu restorandan çok memnun ayrıldım. Arkadaşlarımızla her çeşitten denedik, hepsi birbirinden güzeldi. Gitmek isteyenler tereddüt etmeden gidebilir.",
  },
  {
    isim: "Erkan Öz",
    zaman: "2 gün önce",
    etiket: "Akşam yemeği",
    metin:
      "İlk defa gittim; tavuk kanat gerçekten çok güzel olmuş. Salatası ve ikram istiridye mantarı tavsiye edilir. Fiyatlar diğer lokantalara göre uygun, porsiyonlar doyurucu.",
  },
  {
    isim: "Doğukan Öz",
    zaman: "2 gün önce",
    etiket: "Akşam yemeği",
    metin:
      "İlk defa ailemle geldim. Karşılama gayet güzeldi, fiyatlar uygun, lezzet çok iyiydi. Açık ayranı da harikaydı.",
  },
  {
    isim: "TÜLAY SAKALLI",
    zaman: "2 gün önce",
    etiket: "Deneyim",
    metin:
      "Harika bir deneyimdi. Yemeklerin lezzeti, sunumu ve işletmenin sıcak atmosferi gerçekten çok güzeldi. Misafirperverlikleri için teşekkür ederim. Ankara'da güzel yemek isteyenlere tavsiye ederim.",
  },
];

const ilkSatir = [...yorumlar.slice(0, 8), ...yorumlar.slice(0, 8)];
const ikinciSatir = [...yorumlar.slice(8), ...yorumlar.slice(8)];

export default function MusteriYorumlari() {
  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <style>{`
        @keyframes yorum-flow-left { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes yorum-flow-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
      `}</style>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.45em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
              Misafir Yorumları
            </p>
            <h2 className="leading-[0.95]" style={{ fontFamily: "var(--font-display)", color: "var(--paper)", fontSize: "clamp(3rem, 8vw, 8rem)", fontWeight: 500 }}>
              Sofradan kalan izlenimler.
            </h2>
          </div>

          <GoogleIsletmeKarti />
        </div>
      </div>

      <div className="relative z-10 -mx-5 md:-mx-8">
        <div className="mb-5 flex w-max gap-5" style={{ animation: "yorum-flow-left 58s linear infinite" }}>
          {ilkSatir.map((yorum, index) => <YorumKart key={`${yorum.isim}-a-${index}`} yorum={yorum} />)}
        </div>
        <div className="flex w-max gap-5" style={{ animation: "yorum-flow-right 64s linear infinite" }}>
          {ikinciSatir.map((yorum, index) => <YorumKart key={`${yorum.isim}-b-${index}`} yorum={yorum} />)}
        </div>
      </div>
    </section>
  );
}

function GoogleIsletmeKarti() {
  return (
    <aside className="rounded-[24px] border p-6 md:p-8" style={{ borderColor: "rgba(229,93,19,0.42)", backgroundColor: "rgba(26,20,17,0.68)", boxShadow: "0 24px 80px rgba(0,0,0,0.24)" }}>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.32em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>
            Google Yorum Özeti
          </p>
          <p style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.55)", fontSize: 12 }}>
            Yorumlar doğrulanmamıştır
          </p>
        </div>
        <div className="text-right">
          <div style={{ fontFamily: "var(--font-display)", color: "var(--paper)", fontSize: "clamp(3.5rem, 7vw, 6rem)", lineHeight: 0.85 }}>4,9</div>
          <div className="mt-2" style={{ color: "var(--accent)", letterSpacing: 2 }}>★★★★★</div>
          <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em]" style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.7)" }}>
            132 yorum
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {[96, 6, 2, 1, 1].map((oran, index) => (
          <div key={index} className="grid grid-cols-[18px_1fr] items-center gap-3">
            <span className="text-xs font-bold" style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.75)" }}>{5 - index}</span>
            <div className="h-2 overflow-hidden rounded-full" style={{ backgroundColor: "rgba(245,238,226,0.14)" }}>
              <div className="h-full rounded-full" style={{ width: `${oran}%`, backgroundColor: "var(--accent)" }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 text-center">
        <div className="rounded-[16px] border px-4 py-3" style={{ borderColor: "rgba(245,238,226,0.12)", backgroundColor: "rgba(245,238,226,0.05)" }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>Yiyecek</p>
          <p className="mt-1 text-sm font-bold" style={{ fontFamily: "var(--font-sans)", color: "var(--paper)" }}>5/5</p>
        </div>
        <div className="rounded-[16px] border px-4 py-3" style={{ borderColor: "rgba(245,238,226,0.12)", backgroundColor: "rgba(245,238,226,0.05)" }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>Hizmet</p>
          <p className="mt-1 text-sm font-bold" style={{ fontFamily: "var(--font-sans)", color: "var(--paper)" }}>5/5</p>
        </div>
      </div>

      <a href={CONFIG.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex rounded-full px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ fontFamily: "var(--font-sans)", backgroundColor: "var(--accent)", color: "var(--char)" }}>
        Yorum ekleyin
      </a>
    </aside>
  );
}

function YorumKart({ yorum }: { yorum: (typeof yorumlar)[number] }) {
  return (
    <article className="min-h-[255px] w-[330px] shrink-0 rounded-[20px] border p-5 md:w-[410px]" style={{ borderColor: "rgba(245,238,226,0.14)", backgroundColor: "rgba(245,238,226,0.06)", boxShadow: "0 18px 54px rgba(0,0,0,0.22)" }}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <div className="flex gap-1" style={{ color: "var(--accent)", fontSize: 17 }}>★★★★★</div>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.42)" }}>{yorum.zaman}</span>
      </div>
      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.28em]" style={{ fontFamily: "var(--font-sans)", color: "var(--accent)" }}>{yorum.etiket}</p>
      <h3 className="mb-4 text-lg" style={{ fontFamily: "var(--font-display)", color: "var(--paper)", fontWeight: 500 }}>{yorum.isim}</h3>
      <p className="text-sm leading-relaxed" style={{ fontFamily: "var(--font-sans)", color: "rgba(245,238,226,0.76)" }}>{yorum.metin}</p>
    </article>
  );
}
