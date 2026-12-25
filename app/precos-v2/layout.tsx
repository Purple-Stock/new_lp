import type { ReactNode } from "react";
import { buildPageMetadata } from "@/lib/metadata";
import {
  PRICING_PAGE_DESCRIPTION,
  PRICING_PAGE_TITLE,
} from "@/lib/seo-page-copy";

// Preview da estratégia 2 (oferta Hormozi): noindex até aprovação e troca/A-B com /precos.
export const metadata = buildPageMetadata({
  title: `${PRICING_PAGE_TITLE} — v2`,
  description: PRICING_PAGE_DESCRIPTION,
  path: "/precos-v2",
  robots: { index: false, follow: false },
});

export default function PrecosV2Layout({ children }: { children: ReactNode }) {
  return children;
}
