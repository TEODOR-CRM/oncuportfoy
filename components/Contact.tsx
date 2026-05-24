"use client";

import { useState, type FormEvent } from "react";
import { FadeIn } from "./FadeIn";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSent(true);
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 600);
  }

  return (
    <section
      id="iletisim"
      className="py-20 md:py-36 border-t border-border"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-12 gap-6 md:gap-10 mb-14 md:mb-20">
          <div className="col-span-12 md:col-span-3">
            <FadeIn>
              <div className="text-[11px] uppercase tracking-[0.24em] text-muted mb-4">
                05 — İletişim
              </div>
              <h2 className="font-display text-[26px] md:text-[30px] leading-[1.05] tracking-tight">
                Konuşalım.
              </h2>
            </FadeIn>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-10 md:gap-16">
          <div className="col-span-12 md:col-span-7">
            <Reveal>
              <h3
                className="font-display tracking-[-0.028em] leading-[0.92]"
                style={{ fontSize: "clamp(2.75rem, 6.8vw, 6.5rem)" }}
              >
                Sıradaki
                <br />
                projeyi
                <br />
                konuş
                <span className="text-accent">a</span>
                lım
                <span className="text-accent">.</span>
              </h3>
            </Reveal>

            <FadeIn delay={0.15}>
              <dl className="mt-12 md:mt-20 grid sm:grid-cols-2 gap-10 max-w-[540px] text-[14px]">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.24em] text-muted mb-3">
                    Adres
                  </dt>
                  <dd className="leading-[1.7] not-italic">
                    Hoşnudiye Mh.
                    <br />
                    İsmet İnönü-1 Cd. No: 47
                    <br />
                    Tepebaşı, Eskişehir
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.24em] text-muted mb-3">
                    Doğrudan
                  </dt>
                  <dd className="leading-[1.7] not-italic">
                    <a
                      href="tel:+902220000000"
                      className="hover:text-accent transition-colors tabular-nums"
                    >
                      +90 222 000 00 00
                    </a>
                    <br />
                    <a
                      href="mailto:info@oncuinsaat.com"
                      className="hover:text-accent transition-colors underline-offset-4 hover:underline"
                    >
                      info@oncuinsaat.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.24em] text-muted mb-3">
                    Çalışma
                  </dt>
                  <dd className="leading-[1.7] not-italic">
                    Pazartesi — Cuma
                    <br />
                    09.00 — 18.00
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.24em] text-muted mb-3">
                    Sicil
                  </dt>
                  <dd className="leading-[1.7] not-italic tabular-nums">
                    MERSİS — 0001 / 2008
                    <br />
                    Eskişehir TO 24 / 8421
                  </dd>
                </div>
              </dl>
            </FadeIn>
          </div>

          <div className="col-span-12 md:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="border-t border-border"
              noValidate
            >
              <div className="pt-4 mb-8 md:mb-12 flex items-center justify-between text-[11px] uppercase tracking-[0.24em] text-muted">
                <span>— Teklif formu</span>
                <span className="tabular-nums">03 alan</span>
              </div>

              <Field label="Ad Soyad" name="name" />
              <Field label="E-posta" name="email" type="email" />
              <Field label="Mesaj" name="message" textarea />

              <button
                type="submit"
                disabled={submitting || sent}
                className="mt-6 group inline-flex items-center gap-3 text-accent border-b border-accent pb-1 transition-[gap] duration-300 hover:gap-5 disabled:opacity-70 disabled:cursor-default"
              >
                <span className="text-base md:text-lg font-display tracking-tight">
                  {sent
                    ? "Mesajınız iletildi"
                    : submitting
                    ? "Gönderiliyor"
                    : "Gönder"}
                </span>
                <span
                  className="text-base md:text-lg leading-none"
                  aria-hidden
                >
                  {sent ? "✓" : "→"}
                </span>
              </button>

              <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-muted leading-relaxed max-w-[320px]">
                Bu form, portföy gösterimi içindir. Gerçek teklifler
                için doğrudan e-posta gönderiniz.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: "text" | "email";
  textarea?: boolean;
};

function Field({
  label,
  name,
  type = "text",
  textarea = false,
}: FieldProps) {
  return (
    <div className="border-b border-border py-5">
      <label
        htmlFor={name}
        className="block text-[11px] uppercase tracking-[0.24em] text-muted mb-3"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={3}
          required
          className="w-full bg-transparent outline-none text-base resize-none placeholder:text-fg/30"
          placeholder="Yazın…"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required
          autoComplete={type === "email" ? "email" : "name"}
          className="w-full bg-transparent outline-none text-base placeholder:text-fg/30"
          placeholder="Yazın…"
        />
      )}
    </div>
  );
}
