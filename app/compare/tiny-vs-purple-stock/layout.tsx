import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  TINY_COMPARE_PAGE_DESCRIPTION,
  TINY_COMPARE_PAGE_TITLE,
  TINY_COMPARE_PATH,
} from "@/lib/seo-page-copy";

export const metadata = buildPageMetadata({
  title: TINY_COMPARE_PAGE_TITLE,
  description: TINY_COMPARE_PAGE_DESCRIPTION,
  path: TINY_COMPARE_PATH,
});

export default function TinyCompareLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
