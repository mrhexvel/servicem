/**
 * SEO: мета-теги и структурированные данные (schema.org JSON-LD),
 * по которым Google и Яндекс понимают, что это за организация, где она и что ремонтирует.
 */
import type { MetaDescriptor } from "react-router";
import { BRAND_PAGES, HOURS, SITE, type BrandPage } from "./site";

const OG_IMAGE = `${SITE.url}/og.png`;
const BUSINESS_ID = `${SITE.url}/#business`;

/** Общие теги страницы: title, description, canonical, Open Graph, Twitter. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): MetaDescriptor[] {
  const url = SITE.url + path;
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { name: "geo.region", content: "KG-GB" },
    { name: "geo.placename", content: "Бишкек" },
    { name: "geo.position", content: `${SITE.geo.lat};${SITE.geo.lng}` },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE.name },
    { property: "og:locale", content: "ru_RU" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE },
  ];
}

const ld = (data: object): MetaDescriptor => ({ "script:ld+json": data });

const DAY_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** Карточка организации — то же, что в Google Картах, только на сайте. */
export function businessLd(): MetaDescriptor {
  const open = HOURS.map((h, i) => ({ ...h, en: DAY_EN[i] })).filter((h) => h.open);
  return ld({
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ElectronicsStore"],
    "@id": BUSINESS_ID,
    name: SITE.name,
    alternateName: ["Сервис М", "Servicem", "Service M"],
    description:
      "Авторизованный сервисный центр Samsung и Apple в Бишкеке. Ремонт телефонов и планшетов Samsung, iPhone, iPad, Xiaomi, Redmi и POCO.",
    url: SITE.url + "/",
    telephone: SITE.phoneHref.replace("tel:", ""),
    image: OG_IMAGE,
    logo: `${SITE.url}/favicon.svg`,
    priceRange: "$$",
    currenciesAccepted: "KGS",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Ибраимова, 108б",
      addressLocality: "Бишкек",
      postalCode: "720040",
      addressCountry: "KG",
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsUrl,
    areaServed: { "@type": "City", name: "Бишкек" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: open.map((h) => h.en),
        opens: open[0].open,
        closes: open[0].close,
      },
    ],
    knowsAbout: ["Ремонт Samsung", "Ремонт iPhone", "Ремонт iPad", "Ремонт Xiaomi", "Замена экрана", "Замена аккумулятора"],
    makesOffer: BRAND_PAGES.map((b) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: `Ремонт ${b.key === "apple" ? "iPhone и iPad" : b.name}`, url: SITE.url + b.path },
    })),
  });
}

export function faqLd(items: { q: string; a: string }[]): MetaDescriptor {
  return ld({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}

/** Услуга на странице бренда + «хлебные крошки» для выдачи. */
export function brandLd(b: BrandPage, services: { title: string; text: string }[]): MetaDescriptor[] {
  const url = SITE.url + b.path;
  return [
    ld({
      "@context": "https://schema.org",
      "@type": "Service",
      name: b.h1.join(" "),
      serviceType: `Ремонт ${b.name}`,
      description: b.description,
      url,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "City", name: "Бишкек" },
      brand: { "@type": "Brand", name: b.name },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Услуги по ремонту ${b.name}`,
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.text },
        })),
      },
    }),
    ld({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "SERVICEM", item: SITE.url + "/" },
        { "@type": "ListItem", position: 2, name: b.h1.join(" "), item: url },
      ],
    }),
  ];
}
