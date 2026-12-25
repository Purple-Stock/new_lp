"use client";

import {
  ArrowRight,
  Box,
  MessageCircle,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { PrecosFaqList } from "@/components/precos-faq-list";
import { PrecosOfferPanel } from "@/components/precos-offer-panel";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackSeoCtaClick, trackSignupStarted } from "@/lib/analytics";
import { APP_SIGNUP_URL } from "@/lib/app-urls";
import { buildWhatsAppUrl } from "@/lib/contact";
import { PRECOS_V2_COPY, type PrecosLocale } from "@/lib/precos-page-copy";
import {
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN,
  TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  TEAM_PLAN_MONTHLY_PRICE_NUMBER,
  TEAM_PLAN_TRIAL_DAYS,
} from "@/lib/pricing";
import { buildMonthlyOffer } from "@/lib/structured-data";

const OUTCOME_ICONS = [Shield, Users, Zap] as const;

const priceDisplay: Record<PrecosLocale, string> = {
  pt: TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
  en: TEAM_PLAN_MONTHLY_PRICE_DISPLAY_EN,
  fr: TEAM_PLAN_MONTHLY_PRICE_DISPLAY_PT,
};

export default function PrecosV2Page() {
  const { language } = useLanguage();
  const copy = PRECOS_V2_COPY[language];
  const formattedPrice = priceDisplay[language];

  const softwareApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Purple Stock",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, iOS, Android",
    description:
      "Sistema de controle de estoque com inventário, rastreabilidade, QR Code, teste grátis e operação em tempo real para PMEs.",
    offers: {
      ...buildMonthlyOffer("https://www.purplestock.com.br/precos"),
      description: `Plano único por equipe com ${TEAM_PLAN_TRIAL_DAYS} dias grátis, sem fidelidade e ativação rápida.`,
    },
    provider: {
      "@type": "Organization",
      name: "Purple Stock",
      url: "https://www.purplestock.com.br",
    },
  };

  return (
    <div className="ps-landing-canvas relative min-h-screen overflow-x-hidden">
      <div className="ps-landing-bg" aria-hidden="true">
        <div className="ps-landing-bg-glow" />
        <div className="ps-landing-bg-lines" />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationSchema),
        }}
      />
      <Navbar />

      <main className="relative pb-20">
        <section className="relative z-[1] pt-24 pb-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="ps-panel overflow-hidden">
              <div className="ps-panel-chrome relative flex items-center justify-between px-4 py-2.5 sm:px-5">
                <div className="flex items-center gap-[6px]" aria-hidden="true">
                  <span className="h-[12px] w-[12px] rounded-full bg-[#e86a63] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                  <span className="h-[12px] w-[12px] rounded-full bg-[#e9b54c] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                  <span className="h-[12px] w-[12px] rounded-full bg-[#4ab96a] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.12)]" />
                </div>

                <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
                  <div className="flex h-4 w-4 items-center justify-center rounded bg-brand-ui-primary shadow-sm">
                    <Box className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                  </div>
                  <span className="text-[12px] font-semibold tracking-wide text-slate-600">
                    Purple Stock · Preços
                  </span>
                </div>

                <span className="text-[10px] font-medium text-slate-400">
                  {copy.hero.badge}
                </span>
              </div>

              <div className="p-8 text-center md:p-12">
                <div className="ps-badge-violet mb-6 inline-flex items-center px-4 py-2 text-sm normal-case tracking-normal">
                  <Zap className="mr-2 h-4 w-4" />
                  {copy.hero.badge}
                </div>
                <h1 className="ps-display text-4xl md:text-5xl lg:text-6xl">
                  {copy.hero.title}
                </h1>
                <p className="ps-lead mx-auto mt-6 max-w-3xl text-xl">
                  {copy.hero.subtitle}
                </p>
                <p className="mt-4 text-3xl font-bold text-brand-ui-primary">
                  {formattedPrice}
                  <span className="ml-2 text-base font-medium text-slate-500">
                    {copy.hero.priceLabel}
                  </span>
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link
                    href={APP_SIGNUP_URL}
                    className="ps-btn-primary inline-flex px-6 py-3 text-sm font-semibold"
                    onClick={() => {
                      trackSeoCtaClick({
                        cta_name: "pricing_hero_primary",
                        cta_target: "app",
                        page_section: "pricing_hero",
                        price_value: TEAM_PLAN_MONTHLY_PRICE_NUMBER,
                      });
                      trackSignupStarted({
                        cta_name: "pricing_hero_primary",
                        page_section: "pricing_hero",
                      });
                    }}
                  >
                    {copy.hero.ctaPrimary}
                  </Link>
                  <Link
                    href={buildWhatsAppUrl(
                      "Olá! Quero tirar dúvidas sobre o preço do Purple Stock."
                    )}
                    className="rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800"
                    onClick={() =>
                      trackSeoCtaClick({
                        cta_name: "pricing_hero_secondary",
                        cta_target: "whatsapp",
                        page_section: "pricing_hero",
                        price_value: TEAM_PLAN_MONTHLY_PRICE_NUMBER,
                      })
                    }
                  >
                    {copy.hero.ctaSecondary}
                  </Link>
                </div>
                <p className="mx-auto mt-4 max-w-3xl text-sm text-slate-500">
                  Compare também por cenário em{" "}
                  <Link
                    href="/industrias"
                    className="ps-link-editorial font-semibold"
                  >
                    soluções por setor
                  </Link>{" "}
                  e no guia de{" "}
                  <Link
                    href="/recursos/controle-de-almoxarifado"
                    className="ps-link-editorial font-semibold"
                  >
                    controle de almoxarifado
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <PrecosOfferPanel
          offer={copy.offer}
          formattedPrice={formattedPrice}
          appUrl={APP_SIGNUP_URL}
          whatsappUrl={buildWhatsAppUrl(
            `Olá! Quero entender o plano de ${formattedPrice} por equipe.`
          )}
          onPrimaryClick={() => {
            trackSeoCtaClick({
              cta_name: "pricing_offer_primary",
              cta_target: "app",
              page_section: "pricing_offer_stack",
              price_value: TEAM_PLAN_MONTHLY_PRICE_NUMBER,
              query_cluster: "pricing",
            });
            trackSignupStarted({
              cta_name: "pricing_offer_primary",
              page_section: "pricing_offer_stack",
              query_cluster: "pricing",
            });
          }}
          onSecondaryClick={() =>
            trackSeoCtaClick({
              cta_name: "pricing_offer_secondary",
              cta_target: "whatsapp",
              page_section: "pricing_offer_stack",
              price_value: TEAM_PLAN_MONTHLY_PRICE_NUMBER,
              query_cluster: "pricing",
            })
          }
        />

        <section className="relative z-[1] py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 className="ps-display text-3xl md:text-4xl">
                {copy.outcomes.title}
              </h2>
              <p className="ps-lead mx-auto mt-3 max-w-3xl text-lg">
                {copy.outcomes.subtitle}
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {copy.outcomes.cards.map((card, index) => {
                const Icon = OUTCOME_ICONS[index] ?? Shield;
                return (
                  <div key={card.title} className="ps-card p-6 text-center">
                    <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-surface-soft">
                      <Icon className="h-6 w-6 text-brand-ui-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-brand-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-slate-600">{card.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <PrecosFaqList title={copy.faqTitle} faqs={copy.faqs} />

        <section className="relative overflow-hidden border-t border-brand-violet/15 py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#2d2248] via-brand-chrome-graphite to-[#1a2f4f]"
          />
          <div
            aria-hidden="true"
            className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-brand-violet/30 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand-link-blue/25 blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="ps-display text-4xl text-white md:text-5xl">
              {copy.final.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-violet-100/90">
              {copy.final.subtitle}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href={APP_SIGNUP_URL}
                onClick={() => {
                  trackSeoCtaClick({
                    cta_name: "pricing_single_bottom_primary",
                    cta_target: "app",
                    page_section: "pricing_bottom_cta",
                    price_value: TEAM_PLAN_MONTHLY_PRICE_NUMBER,
                    query_cluster: "pricing",
                  });
                  trackSignupStarted({
                    cta_name: "pricing_single_bottom_primary",
                    page_section: "pricing_bottom_cta",
                    query_cluster: "pricing",
                  });
                }}
              >
                <Button
                  size="lg"
                  className="ps-btn-primary px-8 py-4 text-lg shadow-[0_8px_28px_rgba(139,92,246,0.4)]"
                >
                  {copy.final.primary}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link
                href={buildWhatsAppUrl(
                  `Olá! Quero tirar dúvidas sobre o plano de ${formattedPrice} por equipe.`
                )}
                onClick={() =>
                  trackSeoCtaClick({
                    cta_name: "pricing_single_bottom_secondary",
                    cta_target: "whatsapp",
                    page_section: "pricing_bottom_cta",
                    price_value: TEAM_PLAN_MONTHLY_PRICE_NUMBER,
                    query_cluster: "pricing",
                  })
                }
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="border border-white/40 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm hover:border-white/55 hover:bg-white/15"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  {copy.final.secondary}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
