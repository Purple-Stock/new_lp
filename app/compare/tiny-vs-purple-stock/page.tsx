import { ProductMoneyPage } from "@/components/product-money-page";
import {
  TINY_COMPARE_FAQS,
  TINY_COMPARE_H1,
  TINY_COMPARE_LEDE,
  TINY_COMPARE_ROWS,
  TINY_COMPARE_SECTIONS,
} from "@/lib/tiny-compare-page";
import {
  APLICATIVO_DE_ESTOQUE_PATH,
  BARCODE_TOOL_PATH,
  BLING_COMPARE_PATH,
  TINY_COMPARE_PAGE_DESCRIPTION,
  TINY_COMPARE_PAGE_TITLE,
  TINY_COMPARE_PATH,
  VS_PLANILHA_PATH,
} from "@/lib/seo-page-copy";

export default function TinyVsPurpleStockPage() {
  return (
    <ProductMoneyPage
      path={TINY_COMPARE_PATH}
      h1={TINY_COMPARE_H1}
      lede={TINY_COMPARE_LEDE}
      queryCluster="compare-tiny"
      whatsappText="Olá! Quero ver o Purple Stock como alternativa ao Tiny na locação."
      sections={TINY_COMPARE_SECTIONS}
      faqs={TINY_COMPARE_FAQS}
      compareRows={TINY_COMPARE_ROWS}
      compareTitle="Tiny vs Purple Stock"
      compareLeftLabel="Tiny (Olist ERP)"
      compareRightLabel="Purple Stock"
      relatedLinks={[
        { href: BLING_COMPARE_PATH, label: "Bling vs Purple Stock" },
        { href: BARCODE_TOOL_PATH, label: "gerador de código de barras" },
        { href: VS_PLANILHA_PATH, label: "vs planilha" },
        { href: APLICATIVO_DE_ESTOQUE_PATH, label: "aplicativo de estoque" },
        { href: "/precos", label: "preços" },
      ]}
      schemaName={TINY_COMPARE_PAGE_TITLE}
      schemaDescription={TINY_COMPARE_PAGE_DESCRIPTION}
      breadcrumbName="vs Tiny"
      utmSource="compare"
      utmMedium="organic"
      utmCampaign="tiny-vs-purple-stock"
    />
  );
}
