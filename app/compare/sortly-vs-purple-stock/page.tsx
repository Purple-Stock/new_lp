import { ProductMoneyPage } from "@/components/product-money-page";
import {
  SORTLY_COMPARE_FAQS,
  SORTLY_COMPARE_H1,
  SORTLY_COMPARE_LEDE,
  SORTLY_COMPARE_ROWS,
  SORTLY_COMPARE_SECTIONS,
} from "@/lib/sortly-compare-page";
import {
  APLICATIVO_DE_ESTOQUE_PATH,
  BARCODE_TOOL_PATH,
  SORTLY_COMPARE_PAGE_DESCRIPTION,
  SORTLY_COMPARE_PAGE_TITLE,
  SORTLY_COMPARE_PATH,
  VS_PLANILHA_PATH,
} from "@/lib/seo-page-copy";

export default function SortlyVsPurpleStockPage() {
  return (
    <ProductMoneyPage
      path={SORTLY_COMPARE_PATH}
      h1={SORTLY_COMPARE_H1}
      lede={SORTLY_COMPARE_LEDE}
      queryCluster="compare-sortly"
      whatsappText="Olá! Quero comparar Sortly e Purple Stock na locação."
      sections={SORTLY_COMPARE_SECTIONS}
      faqs={SORTLY_COMPARE_FAQS}
      compareRows={SORTLY_COMPARE_ROWS}
      compareTitle="Sortly vs Purple Stock"
      compareLeftLabel="Sortly"
      compareRightLabel="Purple Stock"
      relatedLinks={[
        { href: BARCODE_TOOL_PATH, label: "gerador de código de barras" },
        { href: VS_PLANILHA_PATH, label: "vs planilha" },
        { href: APLICATIVO_DE_ESTOQUE_PATH, label: "aplicativo de estoque" },
        { href: "/precos", label: "preços" },
      ]}
      schemaName={SORTLY_COMPARE_PAGE_TITLE}
      schemaDescription={SORTLY_COMPARE_PAGE_DESCRIPTION}
      breadcrumbName="vs Sortly"
    />
  );
}
