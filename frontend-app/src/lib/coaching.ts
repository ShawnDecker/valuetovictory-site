// Coaching rate card. Source of truth: Stripe products + assessment.valuetovictory.com/pricing
// (Shawn 2026-12-18; memory project_coaching_tier_pricing.md). First session is 20% off everything.
// Change prices here only.

const FUNNEL = 'https://assessment.valuetovictory.com';

export const FIRST_SESSION_DISCOUNT = 0.2;

export const COACHING_RATES = [
  { name: 'Life Coaching', minutes: 60, price: 300 },
  { name: 'Real Estate Consulting', minutes: 30, price: 300 },
  { name: 'Real Estate Consulting', minutes: 60, price: 500 },
] as const;

export const firstSessionPrice = (price: number) => Math.round(price * (1 - FIRST_SESSION_DISCOUNT));

export const COACHING_LINKS = {
  freeCall: `${FUNNEL}/consult`,    // free 30-minute call with Shawn (same link as the coaching page)
  freeCallMinutes: 30,
  fullPage: `${FUNNEL}/coaching`,   // full coaching page with booking + member discounts
  pricing: `${FUNNEL}/pricing`,
} as const;
