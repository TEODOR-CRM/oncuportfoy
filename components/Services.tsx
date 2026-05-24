import { FadeIn } from "./FadeIn";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    n: "01",
    title: "Konut Projeleri",
    desc:
      "Çok katlı yaşam alanlarından özel villalara; doğru malzeme, dayanıklı sistem ve yaşanılabilir plan.",
  },
  {
    n: "02",
    title: "Ticari Yapılar",
    desc:
      "Ofis, otel ve perakende projeleri; kullanım dilini iş hedefleriyle hizalayan tasarım odaklı uygulama.",
  },
  {
    n: "03",
    title: "Endüstriyel İnşaat",
    desc:
      "Fabrika ve lojistik tesisleri; üretim akışına göre planlanmış geniş açıklıklı çelik ve betonarme strüktürler.",
  },
  {
    n: "04",
    title: "Restorasyon",
    desc:
      "Tarihî dokuya saygılı, özgün malzeme bilgisiyle yürütülen koruma odaklı yenileme ve güçlendirme işleri.",
  },
  {
    n: "05",
    title: "Anahtar Teslim",
    desc:
      "Avan projeden ince işe kadar tüm süreçleri tek elden yöneten uçtan uca proje teslim modeli.",
  },
] as const;

export function Services() {
  return (
    <section id="hizmetler" className="py-20 md:py-36 border-t border-border">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-14 md:mb-24">
          <div className="col-span-12 md:col-span-3">
            <FadeIn>
              <div className="text-[11px] uppercase tracking-[0.24em] text-muted mb-4">
                02 — Hizmetler
              </div>
            </FadeIn>
            <Reveal delay={0.05}>
              <h2 className="font-display text-[26px] md:text-[30px] leading-[1.05] tracking-tight">
                Beş iş kolu,
                <br />
                tek disiplin.
              </h2>
            </Reveal>
          </div>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <Reveal delay={0.08}>
              <p
                className="font-display tracking-[-0.018em] leading-[1.15] text-fg/90"
                style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.5rem)" }}
              >
                Planlama, ruhsat süreçleri, uygulama ve teslim;
                tamamını kendi ekibimizle yönetiyoruz. Taşeronlaştırdığımız
                yalnızca özel uzmanlık işleri.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="border-t border-border">
          {SERVICES.map((s, i) => (
            <li key={s.n}>
              <FadeIn delay={i * 0.04}>
                <div className="group border-b border-border">
                  <div className="grid grid-cols-12 gap-x-6 md:gap-x-10 py-8 md:py-14 items-baseline">
                    <div className="col-span-3 md:col-span-2">
                      <span
                        className="font-display text-accent tabular-nums tracking-tight block leading-none transition-transform duration-500 group-hover:-translate-x-1"
                        style={{
                          fontSize: "clamp(2.25rem, 5.8vw, 4.75rem)",
                        }}
                      >
                        {s.n}
                      </span>
                    </div>
                    <div className="col-span-9 md:col-span-5">
                      <h3
                        className="font-display tracking-[-0.018em] leading-[1] transition-all duration-500 group-hover:text-accent group-hover:translate-x-2"
                        style={{
                          fontSize: "clamp(1.625rem, 3.8vw, 3.25rem)",
                        }}
                      >
                        {s.title}
                      </h3>
                    </div>
                    <div className="col-span-12 md:col-span-5 mt-5 md:mt-0">
                      <p className="text-[14px] md:text-[15px] leading-[1.72] text-muted max-w-[460px]">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
