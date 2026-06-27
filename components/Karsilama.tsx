export default function Karsilama() {
  return (
    <section
      className="relative min-h-[100svh] overflow-hidden px-5 py-24 md:px-8 md:py-28 lg:flex lg:items-center"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <div className="grid items-center gap-9 md:gap-12 lg:grid-cols-[minmax(300px,0.78fr)_minmax(460px,1.22fr)] xl:grid-cols-[minmax(360px,0.82fr)_minmax(560px,1.18fr)]">
          <div className="flex justify-start">
            <div
              className="relative w-full max-w-[360px] overflow-hidden md:max-w-[410px] lg:max-w-[430px] xl:max-w-[470px]"
              style={{
                aspectRatio: "4 / 5",
                borderRadius: "24px",
                border: "clamp(5px, 0.5vw, 8px) solid var(--accent)",
                boxShadow: "0 26px 80px rgba(0,0,0,0.5), 0 0 36px rgba(229,93,19,0.22)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/karsilama/sefa-okyay-kilic.jpg"
                alt="Sefa Okyay Kılıç"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>

          <div className="text-left lg:pl-2 xl:pl-8">
            <div className="max-w-[820px]">
              <p
                className="mb-5 leading-[1.02] md:mb-6"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--paper)",
                  fontSize: "clamp(2.05rem, 3.4vw, 4.6rem)",
                  fontWeight: 500,
                }}
              >
                MasterChef yarışmacısı{' '}
                <span style={{ color: "var(--accent)", fontStyle: "italic" }}>Sefa Okyay Kılıç'tan</span>
              </p>

              <h2
                className="leading-[1.03]"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--paper)",
                  fontSize: "clamp(2.3rem, 4.2vw, 5.45rem)",
                  fontWeight: 500,
                }}
              >
                Tavuğun, köftenin ve gerçek ızgara lezzetinin buluştuğu{' '}
                <span style={{ color: "var(--accent)", fontStyle: "italic" }}>Izgara Sefası</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
