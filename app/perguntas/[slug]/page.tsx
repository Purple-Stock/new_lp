import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProductMoneyPage } from "@/components/product-money-page";
import { buildPageMetadata } from "@/lib/metadata";
import { GEO_PROMPT_PAGES, getGeoPromptPage } from "@/lib/geo-prompt-pages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return GEO_PROMPT_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getGeoPromptPage(slug);

  if (!page) {
    return buildPageMetadata({
      title: "Perguntas de estoque com QR",
      description:
        "Respostas de comprador sobre locadora, check-in, almoxarifado de obra e sistema de estoque com QR.",
      path: "/perguntas",
    });
  }

  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: page.path,
  });
}

export default async function GeoPromptPageRoute({ params }: PageProps) {
  const { slug } = await params;
  const page = getGeoPromptPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <ProductMoneyPage
      path={page.path}
      h1={page.h1}
      lede={page.lede}
      queryCluster={page.queryCluster}
      whatsappText={page.whatsappText}
      sections={page.sections}
      faqs={page.faqs}
      relatedLinks={page.relatedLinks}
      tables={page.tables}
      steps={page.steps}
      schemaName={page.title}
      schemaDescription={page.description}
      breadcrumbName={page.breadcrumbName}
      utmSource={page.utmSource}
      utmMedium={page.utmMedium}
      utmCampaign={page.utmCampaign}
    />
  );
}
