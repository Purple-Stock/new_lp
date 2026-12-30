"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackSeoCtaClick, trackSignupStarted } from "@/lib/analytics";
import { buildAppSignupUrl } from "@/lib/app-urls";
import { buildWhatsAppUrl } from "@/lib/contact";

type ProductMoneyCtaProps = {
  queryCluster: string;
  whatsappText: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  pageSection?: "money_hero" | "money_footer";
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
};

export function ProductMoneyCta({
  queryCluster,
  whatsappText,
  primaryLabel = "Começar teste grátis",
  secondaryLabel = "Falar no WhatsApp",
  pageSection = "money_hero",
  utmSource = "site",
  utmMedium = "organic",
  utmCampaign = "product_money",
}: ProductMoneyCtaProps) {
  const ctaSlot = pageSection === "money_footer" ? "footer" : "hero";

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
      <Link
        href={buildAppSignupUrl({
          utm_source: utmSource,
          utm_medium: utmMedium,
          utm_campaign: utmCampaign,
        })}
        onClick={() => {
          trackSeoCtaClick({
            cta_name: `${queryCluster}_${ctaSlot}_primary`,
            cta_target: "app",
            page_section: pageSection,
            query_cluster: queryCluster,
          });
          trackSignupStarted({
            cta_name: `${queryCluster}_${ctaSlot}_primary`,
            page_section: pageSection,
            query_cluster: queryCluster,
          });
        }}
      >
        <Button className="bg-white text-purple-700 hover:bg-gray-100">
          {primaryLabel}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </Link>
      <Link
        href={buildWhatsAppUrl(whatsappText)}
        onClick={() =>
          trackSeoCtaClick({
            cta_name: `${queryCluster}_${ctaSlot}_secondary`,
            cta_target: "whatsapp",
            page_section: pageSection,
            query_cluster: queryCluster,
          })
        }
      >
        <Button
          variant="outline"
          className="border-white/50 text-white hover:bg-white/10"
        >
          <MessageCircle className="mr-2 h-4 w-4" />
          {secondaryLabel}
        </Button>
      </Link>
    </div>
  );
}
