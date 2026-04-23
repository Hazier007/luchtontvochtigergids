import type { AffiliateOffer } from "@/lib/content";
import { buildAffiliateUrl } from "@/lib/affiliate";

type AffiliateOffersProps = {
  offers: AffiliateOffer[];
  contextSlug: string;
};

export function AffiliateOffers({
  offers,
  contextSlug,
}: AffiliateOffersProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h2 className="text-lg font-semibold text-slate-900">Aanbevolen deals</h2>
      <p className="mt-2 text-sm text-slate-600">
        Vergelijk prijzen en voorwaarden bij meerdere winkels.
      </p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {offers.map((offer) => (
          <a
            key={`${contextSlug}-${offer.merchant}-${offer.targetUrl}`}
            href={buildAffiliateUrl(offer, contextSlug)}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="rounded-lg border border-slate-200 bg-white p-4 hover:border-sky-300"
          >
            <p className="text-sm font-semibold text-slate-900">{offer.label}</p>
            <p className="mt-1 text-xs text-slate-600">{offer.offerHint}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

