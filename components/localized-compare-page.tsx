"use client";

import { ProductMoneyPage } from "@/components/product-money-page";
import { useLanguage } from "@/contexts/LanguageContext";
import { getBoxheroCompareCopy } from "@/lib/boxhero-compare-page";
import { resolveComparePageLocale } from "@/lib/compare-page-i18n";
import { getSortlyCompareCopy } from "@/lib/sortly-compare-page";
import {
  BOXHERO_COMPARE_PAGE_DESCRIPTION,
  BOXHERO_COMPARE_PAGE_TITLE,
  BOXHERO_COMPARE_PATH,
  SORTLY_COMPARE_PAGE_DESCRIPTION,
  SORTLY_COMPARE_PAGE_TITLE,
  SORTLY_COMPARE_PATH,
} from "@/lib/seo-page-copy";

type CompareCompetitor = "sortly" | "boxhero";

type LocalizedComparePageProps = {
  competitor: CompareCompetitor;
};

export function LocalizedComparePage({
  competitor,
}: LocalizedComparePageProps) {
  const { language } = useLanguage();
  const locale = resolveComparePageLocale(language);
  const copy =
    competitor === "sortly"
      ? getSortlyCompareCopy(locale)
      : getBoxheroCompareCopy(locale);
  const isSortly = competitor === "sortly";

  return (
    <ProductMoneyPage
      path={isSortly ? SORTLY_COMPARE_PATH : BOXHERO_COMPARE_PATH}
      h1={copy.h1}
      lede={copy.lede}
      queryCluster={isSortly ? "compare-sortly" : "compare-boxhero"}
      whatsappText={copy.whatsappText}
      sections={copy.sections}
      faqs={copy.faqs}
      compareRows={copy.rows}
      compareTitle={copy.compareTitle}
      compareLeftLabel={copy.compareLeftLabel}
      compareRightLabel="Purple Stock"
      relatedLinks={copy.relatedLinks}
      schemaName={
        isSortly ? SORTLY_COMPARE_PAGE_TITLE : BOXHERO_COMPARE_PAGE_TITLE
      }
      schemaDescription={
        isSortly
          ? SORTLY_COMPARE_PAGE_DESCRIPTION
          : BOXHERO_COMPARE_PAGE_DESCRIPTION
      }
      breadcrumbName={copy.breadcrumbName}
      criterionLabel={copy.chrome.criterionLabel}
      faqTitle={copy.chrome.faqTitle}
      footerTitle={copy.chrome.footerTitle}
      footerBody={copy.chrome.footerBody}
      primaryLabel={copy.chrome.primaryLabel}
      secondaryLabel={copy.chrome.secondaryLabel}
    />
  );
}
