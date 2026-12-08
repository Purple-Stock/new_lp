import { ProductMoneyPage } from "@/components/product-money-page";
import {
  BOXHERO_COMPARE_FAQS,
  BOXHERO_COMPARE_H1,
  BOXHERO_COMPARE_LEDE,
  BOXHERO_COMPARE_ROWS,
  BOXHERO_COMPARE_SECTIONS,
} from "@/lib/product-compare-pages";
import {
  APLICATIVO_DE_ESTOQUE_PATH,
  BARCODE_TOOL_PATH,
  BOXHERO_COMPARE_PAGE_DESCRIPTION,
  BOXHERO_COMPARE_PAGE_TITLE,
  BOXHERO_COMPARE_PATH,
  VS_PLANILHA_PATH,
} from "@/lib/seo-page-copy";

export default function BoxheroVsPurpleStockPage() {
  return (
    <ProductMoneyPage
      path={BOXHERO_COMPARE_PATH}
      h1={BOXHERO_COMPARE_H1}
      lede={BOXHERO_COMPARE_LEDE}
      queryCluster="compare-boxhero"
      whatsappText="Olá! Quero comparar BoxHero e Purple Stock na locação."
      sections={BOXHERO_COMPARE_SECTIONS}
      faqs={BOXHERO_COMPARE_FAQS}
      compareRows={BOXHERO_COMPARE_ROWS}
      compareTitle="BoxHero vs Purple Stock"
      compareLeftLabel="BoxHero"
      compareRightLabel="Purple Stock"
      relatedLinks={[
        { href: BARCODE_TOOL_PATH, label: "gerador de código de barras" },
        { href: VS_PLANILHA_PATH, label: "vs planilha" },
        { href: APLICATIVO_DE_ESTOQUE_PATH, label: "aplicativo de estoque" },
        { href: "/precos", label: "preços" },
      ]}
      schemaName={BOXHERO_COMPARE_PAGE_TITLE}
      schemaDescription={BOXHERO_COMPARE_PAGE_DESCRIPTION}
      breadcrumbName="vs BoxHero"
    />
  );
}
