import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT"],
  preload: true,
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://oncuinsaat.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Öncü İnşaat — Kurumsal Yapı ve Müteahhitlik",
    template: "%s — Öncü İnşaat",
  },
  description:
    "2008'den beri Eskişehir merkezli; konut, ticari, endüstriyel ve restorasyon projelerinde anahtar teslim çözümler üreten kurumsal müteahhitlik firması.",
  keywords: [
    "Öncü İnşaat",
    "inşaat",
    "müteahhitlik",
    "Eskişehir",
    "anahtar teslim",
    "konut projeleri",
    "endüstriyel yapı",
    "restorasyon",
  ],
  authors: [{ name: "Öncü İnşaat" }],
  creator: "Öncü İnşaat",
  publisher: "Öncü İnşaat",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "Öncü İnşaat",
    title: "Öncü İnşaat — Kurumsal Yapı ve Müteahhitlik",
    description: "Yapılan her şey, bir gün ayakta kalandır.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Öncü İnşaat",
    description: "Yapılan her şey, bir gün ayakta kalandır.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${GeistSans.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-fg font-body antialiased">{children}</body>
    </html>
  );
}
