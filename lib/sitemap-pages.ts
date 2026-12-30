import type { SitemapEntry } from "@/lib/sitemap-blog";
import { glossaryTerms } from "@/data/glossary";
import { GEO_PROMPT_PAGES } from "@/lib/geo-prompt-pages";
import { INDEXABLE_INDUSTRY_SLUGS } from "@/lib/industries-data";

const FEATURE_SLUGS = [
  "analytics-reporting",
  "clothing-manufacturing",
  "equipment-management",
  "factory-management",
  "inventory-control",
  "purchase-sales",
  "qr-code-management",
] as const;

export async function buildPagesSitemapEntries(
  baseUrl: string
): Promise<SitemapEntry[]> {
  const now = new Date();

  const staticRoutes: SitemapEntry[] = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/industrias`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/precos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/glossario`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/codigo-de-barras-gratis`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/features`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/recursos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/documentacao`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/politica-de-privacidade`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/termos-de-uso`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  const featureRoutes = FEATURE_SLUGS.map((feature) => ({
    url: `${baseUrl}/features/${feature}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const resourceRoutes = [
    "controle-de-almoxarifado",
    "aplicativo-de-estoque",
    "controle-de-estoque-com-codigo-de-barras",
    "controle-de-ferramentas",
    "sistema-de-controle-de-estoque",
    "sistema-de-estoque-para-loja",
  ].map((resource) => ({
    url: `${baseUrl}/recursos/${resource}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const compareRoutes = [
    {
      url: `${baseUrl}/purple-stock-vs-planilha`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/bling-vs-purple-stock`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/tiny-vs-purple-stock`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/contaestoque-vs-purple-stock`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/boxhero-vs-purple-stock`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare/sortly-vs-purple-stock`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
  ];

  const geoPromptRoutes = GEO_PROMPT_PAGES.map((page) => ({
    url: `${baseUrl}${page.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const industryRoutes = INDEXABLE_INDUSTRY_SLUGS.map((industry) => ({
    url: `${baseUrl}/industrias/${industry}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const glossaryRoutes = glossaryTerms
    .filter((term) => term.slug !== "lead-time")
    .map((term) => ({
      url: `${baseUrl}/glossario/${term.slug}`,
      lastModified: new Date("2026-04-07"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [
    ...staticRoutes,
    ...featureRoutes,
    ...resourceRoutes,
    ...compareRoutes,
    ...geoPromptRoutes,
    ...industryRoutes,
    ...glossaryRoutes,
  ];
}
