"use client";

import { ArrowRight, Check, MessageCircle, Shield } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { PrecosOfferCopy } from "@/lib/precos-page-copy";

type PrecosOfferPanelProps = {
  offer: PrecosOfferCopy;
  formattedPrice: string;
  appUrl: string;
  whatsappUrl: string;
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
};

export function PrecosOfferPanel({
  offer,
  formattedPrice,
  appUrl,
  whatsappUrl,
  onPrimaryClick,
  onSecondaryClick,
}: PrecosOfferPanelProps) {
  return (
    <section className="relative z-[1] pb-14" aria-labelledby="precos-oferta">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="ps-panel overflow-hidden border-2 border-brand-ui-primary/20">
          <div className="ps-panel-chrome flex items-center justify-between gap-2 px-4 py-2 sm:px-5">
            <span className="text-[11px] font-medium text-slate-500">
              {offer.eyebrow}
            </span>
            <span className="text-[10px] font-medium text-slate-400">
              {offer.priceLabel}
            </span>
          </div>

          <div className="p-8">
            <div className="text-center">
              <h2
                id="precos-oferta"
                className="ps-display text-3xl md:text-4xl"
              >
                {offer.title}
              </h2>
              <p className="ps-lead mx-auto mt-3 max-w-2xl text-lg">
                {offer.description}
              </p>
              <div className="mt-6 flex items-baseline justify-center gap-2">
                <span className="text-5xl font-bold text-brand-ui-primary md:text-6xl">
                  {formattedPrice}
                </span>
                <span className="text-base text-slate-500">
                  {offer.priceLabel}
                </span>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold text-brand-ink">
                {offer.stackTitle}
              </h3>
              <ul className="space-y-3">
                {offer.stack.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start rounded-xl border border-brand-border-soft bg-white p-4"
                  >
                    <div className="mr-3 mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-ui-primary">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-brand-ink">
                          {item.name}
                        </span>
                        <span className="rounded-full border border-brand-ui-primary/25 bg-brand-surface-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-ui-primary">
                          {item.tag}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ps-callout mt-8 p-5">
              <h3 className="flex items-center text-sm font-semibold text-brand-link-blue">
                <Shield className="mr-2 h-4 w-4" />
                {offer.riskTitle}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {offer.riskChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-brand-border-soft bg-white px-3 py-1 text-xs font-medium text-brand-ink"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {offer.guaranteeDetail}
              </p>
              <p className="mt-2 text-xs text-slate-500">{offer.finePrint}</p>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href={appUrl} className="flex-1" onClick={onPrimaryClick}>
                <Button className="ps-btn-primary w-full py-6 text-lg">
                  {offer.ctaPrimary}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link
                href={whatsappUrl}
                className="flex-1"
                onClick={onSecondaryClick}
              >
                <Button
                  variant="outline"
                  className="ps-btn-outline w-full py-6 text-lg"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  {offer.ctaSecondary}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
