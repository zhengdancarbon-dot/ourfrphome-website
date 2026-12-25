import type { MetadataRoute } from "next";
import { applicationPages } from "@/lib/application-pages";
import { activeLocales, defaultLocale, hreflangLocales, localePath, localizedLocales, type Locale, type LocalizedLocale } from "@/lib/i18n/config";
import { getPhaseOneLocalizedPaths, isPhaseOneLocalizedPath } from "@/lib/i18n/phase-one";
import { productCatalog } from "@/lib/product-catalog";
import { absoluteUrl } from "@/lib/seo";
import { technicalArticles } from "@/lib/technical-articles";

// Significant English-page changes from the December 23 release.
// These are sitemap dates, not new technical review or publication dates.
const englishPageLastModified: Record<string, string> = {
  "/catalog": "2026-12-23",
  "/technical-center/3k-200gsm-carbon-fiber-fabric-selection-rfq-guide": "2026-12-23",
};

const productLastModified: Record<string, string> = {
  "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
  "3k-carbon-fiber-laminate-sheet": "2026-07-27",
  "carbon-fiber-yarn-and-tow": "2026-07-27",
  "carbon-fiber-woven-fabric": "2026-07-27",
  "carbon-fiber-ud-fabric": "2026-07-27",
  "structural-strengthening-system": "2026-07-27",
  "fiber-optic-cable-drum": "2026-08-15",
};

const localizedProductLastModified: Partial<Record<LocalizedLocale, Record<string, string>>> = {
  es: {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
  "pt-br": {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
  ru: {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
  ar: {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
  fr: {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
  ko: {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
  pl: {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
  tr: {
    "carbon-fiber-multiaxial-ncf-fabric": "2026-07-27",
    "3k-carbon-fiber-laminate-sheet": "2026-07-27",
    "carbon-fiber-yarn-and-tow": "2026-07-27",
    "carbon-fiber-woven-fabric": "2026-07-27",
    "carbon-fiber-ud-fabric": "2026-07-27",
    "structural-strengthening-system": "2026-07-27",
  },
};

const localizedFiberOpticCableDrumLastModified = "2026-08-15";

const applicationLastModified: Record<string, string> = {
  "automotive-carbon-fiber-parts": "2026-07-27",
  "sports-equipment": "2026-07-22",
  "decorative-cfrp-panels": "2026-07-22",
  "structural-strengthening": "2026-07-27",
};

const localizedApplicationLastModified: Partial<Record<LocalizedLocale, Record<string, string>>> = {
  es: {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
  "pt-br": {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
  ru: {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
  ar: {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
  fr: {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
  ko: {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
  pl: {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
  tr: {
    "automotive-carbon-fiber-parts": "2026-07-27",
    "structural-strengthening": "2026-07-27",
  },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "/", changeFrequency: "weekly", priority: 1, lastModified: new Date("2026-07-21") },
    { path: "/products", changeFrequency: "weekly", priority: 0.95, lastModified: new Date("2026-07-27") },
    { path: "/applications", changeFrequency: "monthly", priority: 0.85 },
    { path: "/processes", changeFrequency: "monthly", priority: 0.85 },
    { path: "/technical-center", changeFrequency: "monthly", priority: 0.85, lastModified: new Date("2026-07-30") },
    { path: "/quality-control", changeFrequency: "monthly", priority: 0.75 },
    { path: "/about", changeFrequency: "monthly", priority: 0.75 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/compliance-end-use-review", changeFrequency: "monthly", priority: 0.7 },
    { path: "/catalog", changeFrequency: "monthly", priority: 0.75, lastModified: new Date("2026-07-22") },
    { path: "/technical-resources", changeFrequency: "monthly", priority: 0.5, lastModified: new Date("2026-07-27") },
    { path: "/packaging-shipping", changeFrequency: "monthly", priority: 0.5 },
  ] as const;
  const productRoutes = productCatalog.map((product) => ({
    path: `/products/${product.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
    ...(productLastModified[product.slug]
      ? { lastModified: new Date(productLastModified[product.slug]) }
      : {}),
  }));
  const applicationRoutes = applicationPages.map((page) => ({
    path: `/applications/${page.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.82,
    ...(applicationLastModified[page.slug]
      ? { lastModified: new Date(applicationLastModified[page.slug]) }
      : {}),
  }));
  const technicalArticleRoutes = technicalArticles.map((article) => ({
    path: `/technical-center/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.78,
    ...(article.reviewedAt || article.publishedAt
      ? { lastModified: new Date(article.reviewedAt || article.publishedAt || "") }
      : {}),
  }));

  const routes = [...staticRoutes, ...productRoutes, ...applicationRoutes, ...technicalArticleRoutes];
  const routeMap = new Map(routes.map((route) => [route.path, route]));

  function alternates(path: string) {
    if (!isPhaseOneLocalizedPath(path)) return undefined;

    return {
      languages: {
        ...Object.fromEntries(
          activeLocales.map((locale) => [
            hreflangLocales[locale],
            absoluteUrl(localePath(path, locale)),
          ]),
        ),
        "x-default": absoluteUrl(localePath(path, defaultLocale)),
      },
    };
  }

  function entry(route: (typeof routes)[number], locale: Locale = defaultLocale) {
    const routeLastModified =
      "lastModified" in route && route.lastModified instanceof Date
        ? route.lastModified
        : undefined;
    const productSlug = route.path.startsWith("/products/")
      ? route.path.slice("/products/".length)
      : undefined;
    const localizedLastModified = locale !== defaultLocale && productSlug
      ? localizedProductLastModified[locale]?.[productSlug]
        ?? (productSlug === "fiber-optic-cable-drum" ? localizedFiberOpticCableDrumLastModified : undefined)
      : undefined;
    const applicationSlug = route.path.startsWith("/applications/")
      ? route.path.slice("/applications/".length)
      : undefined;
    const localizedApplicationDate = locale !== defaultLocale && applicationSlug
      ? localizedApplicationLastModified[locale]?.[applicationSlug]
      : undefined;
    const localizedDate = localizedLastModified || localizedApplicationDate;
    const localizedStaticDate = locale !== defaultLocale && route.path === "/products"
      ? routeLastModified
      : undefined;
    const englishDate = englishPageLastModified[route.path];
    const entryLastModified = locale === defaultLocale
      ? (englishDate ? new Date(englishDate) : routeLastModified)
      : localizedDate
        ? new Date(localizedDate)
        : localizedStaticDate;

    return {
      url: absoluteUrl(localePath(route.path, locale)),
      ...(entryLastModified ? { lastModified: entryLastModified } : {}),
      changeFrequency: route.changeFrequency,
      priority: locale === defaultLocale
        ? route.priority
        : Number(Math.max(route.priority - 0.05, 0.5).toFixed(2)),
      ...(alternates(route.path) ? { alternates: alternates(route.path) } : {}),
    };
  }

  const englishEntries = routes.map((route) => entry(route));
  const localizedEntries = getPhaseOneLocalizedPaths().flatMap((path) => {
    const route = routeMap.get(path);
    if (!route) return [];
    return localizedLocales.map((locale) => entry(route, locale));
  });

  return [...englishEntries, ...localizedEntries];
}
