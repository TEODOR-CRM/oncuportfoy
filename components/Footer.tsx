const SOCIAL = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-accent">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-10 md:py-14 flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-6">
        <div>
          <div className="font-display text-[22px] md:text-[26px] uppercase tracking-[0.04em] leading-none">
            ÖNCÜ İNŞAAT
            <span className="text-accent">.</span>
            <span className="ml-3 md:ml-4 text-muted tabular-nums text-[14px] md:text-[16px] tracking-normal">
              © 2026
            </span>
          </div>
          <div className="mt-4 text-[11px] uppercase tracking-[0.24em] text-muted">
            Eskişehir — Türkiye
          </div>
        </div>

        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.24em] text-muted md:items-end">
          {SOCIAL.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors inline-flex items-center gap-2"
              >
                {s.label}
                <span aria-hidden className="text-[10px]">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
