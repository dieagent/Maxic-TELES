import type { Metadata } from "next";
import site from "@/data/site.json";
import dates from "@/data/dates.json";
import { TWINS } from "@/lib/intl";

export const DOMAIN = "https://telesads.com";
export const ORG_ID = `${DOMAIN}/#organization`;

/* Real last-changed date per URL (generated from git history by scripts/sitemap-dates.mjs). */
export function lastChanged(path: string): string {
  const key = path.endsWith("/") ? path : path + "/";
  return (dates as Record<string, string>)[key] ?? "2026-12-20";
}

/* "2026-12-15" -> "15 December 2026" for visible "Updated" lines. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

export type Json = Record<string, unknown>;

/* ------------------------------------------------------------------ metadata */
export function buildMetadata(opts: { path: string; title: string; description: string; image?: string; type?: "website" | "article"; noindex?: boolean }): Metadata {
  const url = DOMAIN + (opts.path === "/" ? "/" : opts.path + "/");
  const ogFor = (path: string): string => {
    if (path === "/") return "/assets/og/og-home.jpg";
    if (path === "/work") return "/assets/og/og-work.jpg";
    if (path === "/about") return "/assets/og/og-about.jpg";
    if (path === "/contact") return "/assets/og/og-contact.jpg";
    if (path === "/blog") return "/assets/og/og-blog.jpg";
    const cs = path.match(/^\/work-([a-z0-9-]+)$/);
    if (cs) return `/assets/og/og-cs-${cs[1]}.jpg`;
    const slug = path.replace(/^\//, "").replace(/^blog\//, "");
    return `/assets/og/og-${slug}.jpg`;
  };
  const twin = TWINS.find((t) => Object.values(t).includes(opts.path));
  const languages = twin && { ...Object.fromEntries(Object.entries(twin).map(([l, p]) => [l, `${DOMAIN}${p}/`])), "x-default": `${DOMAIN}${twin.en}/` };
  const image = DOMAIN + (opts.image ?? ogFor(opts.path));
  return {
    title: { absolute: opts.title },
    description: opts.description,
    alternates: { canonical: url, ...(languages && { languages }) },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: { siteName: "TELES ADS", type: opts.type ?? "website", title: opts.title, description: opts.description, url, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
  };
}

/* ------------------------------------------------------------------ JSON-LD */
export const organization: Json = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "TELES ADS",
  url: `${DOMAIN}/`,
  logo: { "@type": "ImageObject", url: `${DOMAIN}/assets/logo-512.png`, width: 512, height: 512 },
  image: `${DOMAIN}/assets/og-image.jpg`,
  email: "work@telesads.com",
  description:
    "TELES ADS is a Telegram-first advertising and digital growth agency. It runs Telegram Ads and channel promotion, Meta, Instagram and Google campaigns, creative, Telegram bots and automation for forex, binary, crypto, signal, creator, SaaS and online-business communities. Representation in India and the UAE, clients worldwide.",
  foundingDate: "2024-08",
  founder: { "@type": "Person", name: "Shah Tosif", url: `${DOMAIN}/about/` },
  areaServed: ["India", "United Arab Emirates", "Worldwide"],
  knowsAbout: ["Telegram Ads", "Telegram channel promotion", "Forex advertising", "Crypto advertising", "Binary trading advertising", "Meta Ads", "Google Ads", "Telegram bot development", "Marketing automation", "AI advertising agents"],

  /* Slogan appears on the site: footer sign-off + home ribbon. */
  slogan: "Automate. Advertise. Achieve.",
  /* Real, public profiles that exist today. Phase 8: append live profile URLs ONLY after
     they exist — LinkedIn, YouTube, Clutch, G2, DesignRush and the TELES ADS X account go
     here when created/verified. Do not add a URL before the profile is live. */
  sameAs: ["https://t.me/TelesAds", "https://t.me/TeIeAd", "https://x.com/telesadsx", "https://www.instagram.com/telesads/"],
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: "work@telesads.com", url: "https://t.me/TeIeAd", availableLanguage: ["English", "Hindi"] }],
};

export const website: Json = {
  "@type": "WebSite", "@id": `${DOMAIN}/#website`, url: `${DOMAIN}/`, name: "TELES ADS", publisher: { "@id": ORG_ID }, inLanguage: "en",
};

export const offers: Json = {
  "@type": "OfferCatalog",
  name: "TELES ADS packages",
  itemListElement: site.packages.map((p) => ({
    "@type": "Offer",
    name: `${p.name} package`,
    price: String(p.price),
    priceCurrency: "USD",
    description: `${p.summary} Duration: ${p.per === "month" ? "1 month" : p.per}. Ad spend included. Reach figures are targets, not guarantees.`,
    url: `${DOMAIN}/telegram-ads-cost/`,
  })),
};

export function webpage(path: string, name: string, description: string, kind = "WebPage"): Json {
  const norm = path === "/" ? "/" : (path.endsWith("/") ? path : path + "/");
  return { "@type": kind, "@id": `${DOMAIN}${norm}#webpage`, url: DOMAIN + norm, name, description, isPartOf: { "@id": `${DOMAIN}/#website` }, about: { "@id": ORG_ID }, inLanguage: "en" };
}

export function breadcrumb(items: [string, string][]): Json {
  return { "@type": "BreadcrumbList", itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: DOMAIN + (path === "/" ? "/" : (path.endsWith("/") ? path : path + "/")) })) };
}

export function faqPage(faqs: { q: string; a: string }[]): Json {
  return { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}

export function service(path: string, name: string, serviceType: string, description: string, withOffers = false): Json {
  const norm = path === "/" ? "/" : (path.endsWith("/") ? path : path + "/");
  const s: Json = { "@type": "Service", "@id": `${DOMAIN}${norm}#service`, name, serviceType, description, url: DOMAIN + norm, provider: { "@id": ORG_ID }, areaServed: organization.areaServed };
  if (withOffers) s.offers = (offers as { itemListElement: Json[] }).itemListElement;
  return s;
}

export function article(path: string, headline: string, description: string, image: string, published: string, type = "Article", extra: Json = {}): Json {
  const norm = path === "/" ? "/" : (path.endsWith("/") ? path : path + "/");
  return {
    "@type": type, "@id": `${DOMAIN}${norm}#article`, headline, description, url: DOMAIN + norm, image: DOMAIN + image,
    datePublished: published, dateModified: lastChanged(path), author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, inLanguage: "en", mainEntityOfPage: DOMAIN + norm, ...extra,
  };
}

/* Ton'y Ai, our own product. It lives on tonyads.app; telesads.com only introduces it. */
export const tonyApp: Json = {
  "@type": "SoftwareApplication", "@id": "https://tonyads.app/#app", name: "Ton'y Ai", alternateName: "TonyadAi", url: "https://tonyads.app/",
  sameAs: ["https://t.me/TonyadAi"], image: `${DOMAIN}/brand/tony/tony-app-512.png`,
  description: "An AI ads agent for Telegram Ads that works inside Telegram. It suggests targeting, writes the ad, plans the budget and launches only after the user approves the preview.",
  applicationCategory: "BusinessApplication", operatingSystem: "Telegram", inLanguage: ["en", "hi"], publisher: { "@id": ORG_ID },
};

export function graph(...nodes: Json[]): Json {
  return { "@context": "https://schema.org", "@graph": [organization, website, ...nodes] };
}
