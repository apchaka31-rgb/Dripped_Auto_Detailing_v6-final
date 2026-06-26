import type { Metadata } from "next";
import { faqs, serviceAreas, services, site } from "./site";

const ogImage = "/og-image.svg";

export function meta(title: string, description: string, path = "", keywords: string[] = []): Metadata {
  const url = `${site.domain}${path}`;
  return {
    title,
    description,
    keywords: [
      "mobile detailing Las Vegas",
      "auto detailing Las Vegas",
      "car detailing Las Vegas",
      "ceramic coating Las Vegas",
      "interior detailing Las Vegas",
      ...keywords,
    ],
    metadataBase: new URL(site.domain),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${site.name} Las Vegas mobile detailing` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    "@id": `${site.domain}/#business`,
    name: site.name,
    alternateName: site.shortName,
    url: site.domain,
    image: `${site.domain}/og-image.svg`,
    logo: `${site.domain}/brand/dripped-logo.png`,
    telephone: site.phone,
    priceRange: "$$",
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "US",
    },
    areaServed: serviceAreas.map((area) => ({ "@type": "City", name: area.name })),
    sameAs: [site.instagram, site.googleBusinessUrl].filter(Boolean),
    hasMap: site.mapsUrl,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating,
      reviewCount: "12",
      bestRating: "5",
      worstRating: "1",
    },
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      name: service.name,
      url: `${site.domain}/services/${service.slug}`,
      priceCurrency: "USD",
      price: Math.min(...Object.values(service.prices)),
    })),
  };
}

export function serviceSchema(slug: string) {
  const service = services.find((item) => item.slug === slug);
  if (!service) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.domain}/services/${service.slug}#service`,
    name: service.name,
    description: service.description,
    provider: { "@id": `${site.domain}/#business` },
    areaServed: serviceAreas.map((area) => area.name),
    offers: Object.entries(service.prices).map(([vehicle, price]) => ({
      "@type": "Offer",
      name: `${service.name} - ${vehicle}`,
      priceCurrency: "USD",
      price,
      availability: "https://schema.org/InStock",
      url: `${site.domain}/services/${service.slug}`,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.domain,
    publisher: { "@id": `${site.domain}/#business` },
  };
}
