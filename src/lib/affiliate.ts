import type { AffiliateOffer } from "@/lib/content";

const merchantTagMap: Record<AffiliateOffer["merchant"], string | undefined> = {
  bol: process.env.BOL_AFFILIATE_ID,
  coolblue: process.env.COOLBLUE_AFFILIATE_ID,
  mediamarkt: process.env.MEDIAMARKT_AFFILIATE_ID,
};

export function buildAffiliateUrl(
  offer: AffiliateOffer,
  contextSlug: string,
): string {
  try {
    const parsedUrl = new URL(offer.targetUrl);
    parsedUrl.searchParams.set("utm_source", "luchtontvochtigergids.be");
    parsedUrl.searchParams.set("utm_medium", "affiliate");
    parsedUrl.searchParams.set("utm_campaign", contextSlug);

    const partnerTag = merchantTagMap[offer.merchant];
    if (partnerTag) {
      parsedUrl.searchParams.set("aff_id", partnerTag);
    }

    return parsedUrl.toString();
  } catch {
    return offer.targetUrl;
  }
}

