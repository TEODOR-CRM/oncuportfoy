import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { Reveal } from "./Reveal";

const VALUES = [
  {
    n: "01",
    title: "Dürüstlük",
    desc:
      "Şantiyede ve sözleşmede aynı netlikle çalışırız. Söylenen yapılır, yapılan zamanında teslim edilir.",
  },
  {
    n: "02",
    title: "Süreklilik",
    desc:
      "Teslim, bizim için bir bitiş değil; başlangıçtır. Yapıyı kullananlar yıllar sonra bile karşımızda bir muhatap bulur.",
  },
  {
    n: "03",
    title: "Zanaat",
    desc:
      "Standart işçilik değil ustalık. Demir, beton ve fugaya kadar her detayın bir sahibi vardır.",
  },
] as const;

export function Manifesto() {
  return (
    <section id="felsefe" className="py-20 md:py-36 border-t border-border">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-16">
          <div className="col-span-12 md:col-span-3">
            <div className="md:sticky md:top-28">
              <FadeIn>
                <div className="text-[11px] uppercase tracking-[0.24em] text-muted mb-4">
                  01 — Felsefe
                </div>
              </FadeIn>
              <Reveal delay={0.05}>
                <h2 className="font-display text-[26px] md:text-[30px] leading-[1.05] tracking-tight">
                  Bir manifesto
                  <br />
                  değil;
                  <br />
                  bir disiplin.
                </h2>
              </Reveal>

              <figure className="mt-8 md:mt-12">
                <FadeIn delay={0.18}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-fg/5">
                    <Image
                      src="/manifesto.jpg"
                      alt="Osmanlı taş kemerinde ustanın eli — zanaat ve süreklilik"
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      quality={88}
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-[10px] uppercase tracking-[0.24em] text-muted">
                    <span className="text-accent">—</span>{" "}
                    Taş, el, zaman.
                  </figcaption>
                </FadeIn>
              </figure>
            </div>
          </div>

          <div className="col-span-12 md:col-span-9 md:col-start-5">
            <Reveal delay={0.06}>
              <p
                className="font-display tracking-[-0.018em] leading-[1.1] text-fg mb-14 md:mb-24"
                style={{ fontSize: "clamp(1.9rem, 3.8vw, 3.5rem)" }}
              >
                Bir yapı, içinde yaşayanların hafızasıdır. Bizim için
                inşaat metrekare üretmek değil,{" "}
                <em className="text-accent not-italic">kalıcı bir iz</em>{" "}
                bırakmaktır.
              </p>
            </Reveal>

            <div className="grid md:grid-cols-2 gap-10 md:gap-14 max-w-[780px]">
              <FadeIn delay={0.1}>
                <p className="text-[15px] md:text-base leading-[1.78] text-fg/85">
                  2008 yılında Eskişehir'de kurulan Öncü İnşaat, on
                  yedi yıllık süreçte konuttan endüstriyel yapılara,
                  restorasyondan anahtar teslim projelere uzanan geniş
                  bir yelpazede iş üretti. Her şantiyede aynı disiplin,
                  aynı dikkat.
                </p>
              </FadeIn>
              <FadeIn delay={0.18}>
                <p className="text-[15px] md:text-base leading-[1.78] text-fg/85">
                  Yapının yalnızca duvarlardan ibaret olmadığına
                  inanıyoruz. Doğru malzeme, dürüst işçilik ve zamanla
                  kıymetlenen bir tasarım anlayışı; bizim için
                  pazarlama vaadinden önce gelen şartlardır.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.22}>
              <ul className="mt-16 md:mt-28 grid md:grid-cols-3 gap-10 md:gap-16 border-t border-border pt-10 md:pt-14">
                {VALUES.map((v, i) => (
                  <li key={v.n}>
                    <FadeIn delay={i * 0.07}>
                      <div className="text-accent font-display text-lg mb-3 tabular-nums tracking-tight">
                        — {v.n}
                      </div>
                      <div className="font-display text-2xl md:text-[28px] mb-3 leading-[1.05] tracking-tight">
                        {v.title}
                      </div>
                      <p className="text-sm leading-[1.72] text-muted">
                        {v.desc}
                      </p>
                    </FadeIn>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
