import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  BOXHERO_COMPARE_PAGE_DESCRIPTION,
  BOXHERO_COMPARE_PAGE_TITLE,
  BOXHERO_COMPARE_PATH,
} from "@/lib/seo-page-copy";

export const metadata = buildPageMetadata({
  title: BOXHERO_COMPARE_PAGE_TITLE,
  description: BOXHERO_COMPARE_PAGE_DESCRIPTION,
  path: BOXHERO_COMPARE_PATH,
});

export default function BoxheroCompareLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
