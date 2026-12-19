// Coaching rate card. Source of truth: Stripe products + assessment.valuetovictory.com/pricing
// (Shawn 2026-12-18; memory project_coaching_tier_pricing.md). First session is 20% off everything.
// Change prices here only.

const FUNNEL = 'https://assessment.valuetovictory.com';

export const FIRST_SESSION_DISCOUNT = 0.2;

// payUrl = Stripe payment link on the current product (created 12-19). Each accepts
// promo code FIRST_SESSION_CODE (20% off once, these 3 products only).
export const FIRST_SESSION_CODE = 'FIRSTSESSION';

export const COACHING_RATES = [
  { name: 'Life Coaching', minutes: 60, price: 300, payUrl: 'https://buy.stripe.com/7sYfZg58o3TSdNDgQI6oo0x' },
  { name: 'Real Estate Consulting', minutes: 30, price: 300, payUrl: 'https://buy.stripe.com/7sY8wO44keyw7pf6c46oo0y' },
  { name: 'Real Estate Consulting', minutes: 60, price: 500, payUrl: 'https://buy.stripe.com/9B67sK30ggGEbFvask6oo0z' },
] as const;

export const firstSessionPrice = (price: number) => Math.round(price * (1 - FIRST_SESSION_DISCOUNT));

export const COACHING_LINKS = {
  // Free 15-minute intro call (Shawn's 12-19 table; same Calendly event the Six Paths button uses).
  freeCall: 'https://calendly.com/valuetovictory/15min?utm_source=valuetovictory.com&utm_campaign=coaching_rates',
  freeCallMinutes: 15,
  fullPage: `${FUNNEL}/coaching`,   // full coaching page with booking + member discounts
  pricing: `${FUNNEL}/pricing`,
} as const;
