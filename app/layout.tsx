// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono, Bebas_Neue, Pacifico } from "next/font/google";
import "./globals.css";
import { CookieBanner } from "@/components/cookie-banner"

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Rotakeyf | Motosiklet Bakım ve Servis",
    template: "%s | Rotakeyf",
  },
  description:
    "Eskişehir’de motosiklet bakımı, yağ değişimi, aksesuarlar ve ikinci el motosiklet ilanları.",
  keywords: ["Rotakeyf", "Eskişehir motosiklet servisi", "motosiklet bakımı", "yağ değişimi"],
  authors: [{ name: "Rotakeyf" }],
  metadataBase: new URL("https://rotakeyf.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rotakeyf | Motosiklet Bakım ve Servis — Eskişehir",
    description:
    "Eskişehir’de motosiklet bakımı, yağ değişimi, aksesuarlar ve ikinci el motosiklet ilanları.",
    url: "https://rotakeyf.com",
    siteName: "Rotakeyf",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/rotayazı.png",
        width: 1200,
        height: 630,
        alt: "Rotakeyf Motor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rotakeyf | Motosiklet Bakım ve Servis — Eskişehir",
    description:
    "Eskişehir’de motosiklet bakımı, yağ değişimi, aksesuarlar ve ikinci el motosiklet ilanları.",
    images: ["/rotayazı.png"],
  },
  icons: {
    icon: "/alperem.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} ${bebasNeue.variable} ${pacifico.variable} antialiased`}
    >
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}