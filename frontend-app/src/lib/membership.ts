import { VTV } from './vtv-links';

// Compact membership list for the coaching page. Full cards with features live in Subscriptions.tsx.
// Pricing canon: VictoryPath $29 / Value Builder $47 / Victory VIP $497 (monthly). Coaching discounts per
// memory project_coaching_tier_pricing.md (10% / 15% / 20%).
export const MEMBERSHIP_TIERS = [
  { name: 'VictoryPath', price: 29, coachingDiscount: 10, line: 'Daily coaching emails, community, AI Skills Level 1', href: VTV.joinIndividual },
  { name: 'Value Builder', price: 47, coachingDiscount: 15, line: 'Two seats for you and your partner, AI Skills Level 2', href: VTV.joinBuilder },
  { name: 'Victory VIP', price: 497, coachingDiscount: 20, line: 'A 1:1 coaching session every month, AI Skills Level 3', href: VTV.joinVip },
] as const;
