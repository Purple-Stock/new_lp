import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  SORTLY_COMPARE_PAGE_DESCRIPTION,
  SORTLY_COMPARE_PAGE_TITLE,
  SORTLY_COMPARE_PATH,
} from "@/lib/seo-page-copy";

export const metadata = buildPageMetadata({
  title: SORTLY_COMPARE_PAGE_TITLE,
  description: SORTLY_COMPARE_PAGE_DESCRIPTION,
  path: SORTLY_COMPARE_PATH,
});

export default function SortlyCompareLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
