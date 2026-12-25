import type { Metadata } from "next";
import type { FaqItem, Volume } from "./content";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://monograph-on-venezuela.vercel.app";

export function buildMetadata({
  title,
  description,
  path,
  image,
  locale = "es",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  locale?: "es" | "en";
}): Metadata {
  const safeImage = image && image !== "a validar" ? image : "/images/caracas-plaza-bolivar.webp";
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        es: path.startsWith("/en") ? path.replace(/^\/en/, "/es") : path,
        en: path.startsWith("/es") ? path.replace(/^\/es/, "/en") : `/en${path === "/" ? "" : path}`,
      },
    },
    openGraph: {
      type: "article",
      locale: locale === "en" ? "en_US" : "es_VE",
      siteName: "Monograph on Venezuela",
      title,
      description,
      url: `${SITE_URL}${path}`,
      images: [
        {
          url: safeImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [safeImage],
    },
  };
}

export function jsonLdForVolume(vol: Volume, locale: "es" | "en" = "es") {
  const url = `${SITE_URL}/${locale}/volumes/${vol.estadoSlug}/vol-${vol.vol}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: vol.title,
    description: vol.excerpt,
    inLanguage: locale,
    author: {
      "@type": "Organization",
      name: "Monograph on Venezuela — Venezuela Interiores",
    },
    publisher: {
      "@type": "Organization",
      name: "Monograph on Venezuela",
    },
    about: {
      "@type": "TouristDestination",
      name: `${vol.zona}, ${vol.estado}, Venezuela`,
      description: vol.excerpt,
      touristType: ["Cultural tourism", "Heritage architecture", "Luxury historical travel"],
      containsPlace: vol.lugares.map((placeName) => ({
        "@type": "Place",
        name: placeName,
        address: {
          "@type": "PostalAddress",
          addressRegion: vol.estado,
          addressCountry: "VE",
        },
      })),
    },
    mainEntityOfPage: url,
  };

  return articleSchema;
}

export function jsonLdFaq(faqs: FaqItem[]) {
  if (faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
