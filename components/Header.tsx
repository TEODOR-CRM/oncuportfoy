"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV = [
  { href: "#felsefe", label: "Felsefe" },
  { href: "#hizmetler", label: "Hizmetler" },
  { href: "#projeler", label: "Projeler" },
  { href: "#iletisim", label: "İletişim" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  /** true = past the hero, switch to dark text on light bg */
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.85;
      setPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Mobile menu is always light-on-dark for legibility
  const onLight = pastHero || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,color] duration-500 ${
        onLight
          ? "bg-bg text-fg border-b border-border/15"
          : "bg-transparent text-bg border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
        <Link
          href="#"
          aria-label="Öncü İnşaat anasayfa"
          className="font-display text-xl md:text-[22px] tracking-tight leading-none"
        >
          ÖNCÜ<span className="text-accent">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-[11px] uppercase tracking-[0.18em] transition-colors hover:text-accent ${
                onLight ? "text-fg/80" : "text-bg/85"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="#iletisim"
            className={`text-[11px] uppercase tracking-[0.18em] border-b pb-[3px] transition-colors hover:text-accent hover:border-accent ${
              onLight ? "border-fg" : "border-bg"
            }`}
          >
            Teklif Al
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          className={`md:hidden text-[11px] uppercase tracking-[0.18em] border-b pb-[3px] ${
            onLight ? "border-fg" : "border-bg"
          }`}
        >
          {open ? "Kapat" : "Menü"}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-border/15 bg-bg text-fg fixed inset-x-0 top-16 bottom-0 overflow-y-auto"
        >
          <nav className="px-6 py-10 flex flex-col">
            {NAV.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl py-5 border-b border-border/15 flex items-baseline gap-6 hover:text-accent transition-colors"
              >
                <span className="text-[11px] uppercase tracking-[0.22em] text-muted tabular-nums">
                  0{i + 1}
                </span>
                {n.label}
              </Link>
            ))}
            <Link
              href="#iletisim"
              onClick={() => setOpen(false)}
              className="mt-10 inline-flex items-center gap-3 text-accent text-sm uppercase tracking-[0.22em] border-b border-accent pb-1 self-start"
            >
              Teklif Al <span aria-hidden>→</span>
            </Link>
            <div className="mt-12 grid grid-cols-2 gap-6 text-[11px] uppercase tracking-[0.22em] text-muted">
              <div>
                <div className="mb-2">Adres</div>
                <div className="text-fg normal-case tracking-normal text-sm leading-relaxed">
                  Hoşnudiye Mh.
                  <br />
                  Eskişehir
                </div>
              </div>
              <div>
                <div className="mb-2">Bağlantı</div>
                <div className="text-fg normal-case tracking-normal text-sm leading-relaxed">
                  +90 222 000 00 00
                  <br />
                  info@oncuinsaat.com
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
