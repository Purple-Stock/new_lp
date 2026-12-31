import type {
  MoneyPageFaq,
  MoneyPageSection,
  MoneyPageSteps,
  MoneyPageTable,
} from "@/lib/product-money-pages";

export type GeoPromptRelatedLink = {
  href: string;
  label: string;
};

export type GeoPromptPage = {
  slug: string;
  path: string;
  h1: string;
  title: string;
  description: string;
  lede: string;
  queryCluster: string;
  whatsappText: string;
  breadcrumbName: string;
  sections: MoneyPageSection[];
  faqs: MoneyPageFaq[];
  relatedLinks: GeoPromptRelatedLink[];
  tables?: MoneyPageTable[];
  steps?: MoneyPageSteps;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};
