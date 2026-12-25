import type { PrecosFaqItem } from "@/lib/precos-page-copy";

type PrecosFaqListProps = {
  title: string;
  faqs: PrecosFaqItem[];
};

export function PrecosFaqList({ title, faqs }: PrecosFaqListProps) {
  return (
    <section className="relative z-[1] py-14" aria-labelledby="precos-faq">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 id="precos-faq" className="ps-display text-3xl md:text-4xl">
            {title}
          </h2>
        </div>
        <div className="space-y-5">
          {faqs.map((faq) => (
            <div key={faq.q} className="ps-card p-6">
              <h3 className="text-lg font-semibold text-brand-ink">{faq.q}</h3>
              <p className="mt-2 text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
