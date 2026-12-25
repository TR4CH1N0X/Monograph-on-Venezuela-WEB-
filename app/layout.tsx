import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/metadata";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Monograph on Venezuela — Venezuela Interiores (72 Volúmenes)",
    template: "%s | Monograph on Venezuela",
  },
  description:
    "Monografía editorial de turismo histórico venezolano para viajeros con criterio. Colección de 72 volúmenes por entidad con arquitectura, lugares verificados y rutas privadas.",
  alternates: {
    canonical: "/",
    languages: { es: "/es", en: "/en" },
  },
  openGraph: {
    type: "website",
    locale: "es_VE",
    alternateLocale: ["en_US"],
    siteName: "Monograph on Venezuela",
    images: [
      {
        url: "/images/caracas-plaza-bolivar.webp",
        width: 1200,
        height: 630,
        alt: "Monograph on Venezuela — Plaza Bolívar de Caracas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Monograph on Venezuela — Venezuela Interiores",
    description: "Turismo histórico, arquitectura patrimonial y rutas curadas en 72 volúmenes.",
    images: ["/images/caracas-plaza-bolivar.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL;

  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {umamiId && umamiSrc ? (
          <script defer src={umamiSrc} data-website-id={umamiId} />
        ) : null}
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
