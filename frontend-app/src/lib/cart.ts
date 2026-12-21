// The valuetovictory.com cart (Shawn 2026-12-20: "a checkout sheet that has 1, 2, 3, whatever they clicked").
// Items live in localStorage so the cart follows the visitor from /books to /coaching to /memberships.
// Checkout hands the slugs to the assessment site's /cart-checkout page, whose API holds the real Stripe
// Prices and opens ONE Stripe checkout for everything. Prices shown here are display copies of the
// same numbers on each page; Stripe always charges its own Price.
import { useSyncExternalStore } from 'react';
import { COACHING_RATES } from './coaching';

const FUNNEL = 'https://assessment.valuetovictory.com';
const CART_PAGE = `${FUNNEL}/cart-checkout`;
const STORAGE_KEY = 'vtv_cart_v1';

export type CartKind = 'membership' | 'digital' | 'session';
export type CartProduct = {
  slug: string;
  name: string;
  detail: string;
  price: number; // dollars, today's charge for one
  interval?: 'month' | 'year';
  kind: CartKind;
};

const coaching = (i: number, slug: string): CartProduct => ({
  slug,
  name: COACHING_RATES[i].name,
  detail: `${COACHING_RATES[i].minutes}-minute session with Shawn`,
  price: COACHING_RATES[i].price,
  kind: 'session',
});

export const CATALOG: Record<string, CartProduct> = {
  'rfm-audiobook': { slug: 'rfm-audiobook', name: 'Running From Miracles: Audiobook', detail: 'Digital audiobook', price: 9.97, kind: 'digital' },
  'loav-presale': { slug: 'loav-presale', name: 'The Lost Art of Value: eBook', detail: 'Digital edition, delivered by email', price: 17.77, kind: 'digital' },
  'life-coaching-60': coaching(0, 'life-coaching-60'),
  're-consulting-30': coaching(1, 're-consulting-30'),
  're-consulting-60': coaching(2, 're-consulting-60'),
  victorypath: { slug: 'victorypath', name: 'VictoryPath membership', detail: 'Monthly plan', price: 29, interval: 'month', kind: 'membership' },
  'value-builder': { slug: 'value-builder', name: 'Value Builder membership', detail: 'Monthly plan, two seats', price: 47, interval: 'month', kind: 'membership' },
  'victory-vip': { slug: 'victory-vip', name: 'Victory VIP membership', detail: 'Monthly plan', price: 497, interval: 'month', kind: 'membership' },
  'victorypath-annual': { slug: 'victorypath-annual', name: 'VictoryPath membership', detail: 'Annual plan, includes The Lost Art of Value', price: 290, interval: 'year', kind: 'membership' },
  'value-builder-annual': { slug: 'value-builder-annual', name: 'Value Builder membership', detail: 'Annual plan, two seats, includes The Lost Art of Value', price: 470, interval: 'year', kind: 'membership' },
};

// Coaching card -> cart slug (same order as COACHING_RATES).
export const COACHING_SLUGS = ['life-coaching-60', 're-consulting-30', 're-consulting-60'] as const;
export const MAX_SESSIONS = 10;

export type CartLine = { slug: string; quantity: number };
type State = { lines: CartLine[]; open: boolean; notice: string };

const clampQty = (n: number) => Math.min(Math.max(n, 1), MAX_SESSIONS);

const readStored = (): CartLine[] => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((l) => l && CATALOG[l.slug])
      .map((l) => ({ slug: String(l.slug), quantity: CATALOG[l.slug].kind === 'session' ? clampQty(parseInt(l.quantity, 10) || 1) : 1 }));
  } catch {
    return [];
  }
};

let state: State = { lines: typeof window === 'undefined' ? [] : readStored(), open: false, notice: '' };
const listeners = new Set<() => void>();
const update = (next: Partial<State>) => {
  state = { ...state, ...next };
  if (next.lines) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines)); } catch { /* private mode */ }
  }
  listeners.forEach((l) => l());
};
// Another tab changed the cart.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => { if (e.key === STORAGE_KEY) update({ lines: readStored() }); });
}

export const useCart = () =>
  useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => { listeners.delete(cb); }; },
    () => state,
    () => state,
  );

export const openCart = () => update({ open: true });
export const closeCart = () => update({ open: false, notice: '' });

// Add, and open the sheet unless { open: false } (the /shop page keeps its own summary). One membership per order: a new plan replaces the old one, and says so.
export const addToCart = (slug: string, opts: { open?: boolean } = {}) => {
  const product = CATALOG[slug];
  if (!product) return;
  let lines = [...state.lines];
  let notice = '';
  if (product.kind === 'membership') {
    const prior = lines.find((l) => CATALOG[l.slug]?.kind === 'membership' && l.slug !== slug);
    if (prior) notice = `One membership per order: ${CATALOG[prior.slug].name} (${CATALOG[prior.slug].detail.toLowerCase()}) was swapped for this one.`;
    lines = lines.filter((l) => CATALOG[l.slug]?.kind !== 'membership' || l.slug === slug);
  }
  const existing = lines.find((l) => l.slug === slug);
  let added = true;
  if (existing) {
    if (product.kind === 'session') lines = lines.map((l) => (l.slug === slug ? { ...l, quantity: clampQty(l.quantity + 1) } : l));
    else { notice = notice || `${product.name} is already in your cart.`; added = false; }
  } else {
    lines.push({ slug, quantity: 1 });
  }
  if (added) {
    const item = gaItem(slug);
    try { if (item) tracker()?.addToCart?.([item]); } catch { /* tracking never breaks the cart */ }
  }
  update({ lines, open: opts.open ?? true, notice });
};

// ---------- analytics (GA4 ecommerce + Meta, via /js/vtv-tracking.js; queued until cookie consent) ----------
type GaItem = { item_id: string; item_name: string; price: number; quantity: number; item_category: string };
type VtvTrack = {
  viewItemList?: (list: string, items: GaItem[]) => void;
  addToCart?: (items: GaItem[]) => void;
  beginCheckout?: (items: GaItem[]) => void;
};
const tracker = (): VtvTrack | undefined => (typeof window === 'undefined' ? undefined : (window as unknown as { vtvTrack?: VtvTrack }).vtvTrack);
const CATEGORY: Record<CartKind, string> = { membership: 'membership', digital: 'book', session: 'coaching' };
const gaItem = (slug: string, quantity = 1): GaItem | null => {
  const p = CATALOG[slug];
  return p ? { item_id: slug, item_name: p.detail ? `${p.name} (${p.detail})` : p.name, price: p.price, quantity, item_category: CATEGORY[p.kind] } : null;
};
const gaItems = (lines: CartLine[]) => lines.map((l) => gaItem(l.slug, l.quantity)).filter((x): x is GaItem => !!x);

// Products shown on a page: every AddToCartButton notes its slug, and one view_item_list goes out per page.
let viewed: string[] = [];
let viewTimer: ReturnType<typeof setTimeout> | undefined;
export const noteViewed = (slug: string) => {
  if (typeof window === 'undefined' || !CATALOG[slug] || viewed.includes(slug)) return;
  viewed.push(slug);
  clearTimeout(viewTimer);
  viewTimer = setTimeout(() => {
    const items = viewed.map((s) => gaItem(s)).filter((x): x is GaItem => !!x);
    viewed = [];
    try { tracker()?.viewItemList?.(window.location.pathname, items); } catch { /* tracking never breaks the page */ }
  }, 800);
};

export const removeFromCart = (slug: string) => update({ lines: state.lines.filter((l) => l.slug !== slug), notice: '' });
export const setQuantity = (slug: string, quantity: number) =>
  update({ lines: state.lines.map((l) => (l.slug === slug ? { ...l, quantity: clampQty(quantity) } : l)) });

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.quantity, 0);
export const cartTotal = (lines: CartLine[]) =>
  Math.round(lines.reduce((sum, l) => sum + (CATALOG[l.slug]?.price || 0) * l.quantity, 0) * 100) / 100;
export const money = (n: number) => `$${Number.isInteger(n) ? n.toLocaleString('en-US') : n.toFixed(2)}`;

// Hand the cart to checkout. It goes through the assessment site's /cart-checkout page, because the
// member login lives there (Shawn 2026-12-21: "fix these"): a member never buys a plan they already
// have, a lower plan upgrades in place, and coaching gets the member discount. Guests go straight on
// to the one Stripe checkout. Resolves with an error message, or navigates away.
export const cartCheckoutUrl = (lines: CartLine[], returnUrl: string) =>
  `${CART_PAGE}?items=${encodeURIComponent(lines.map((l) => `${l.slug}:${l.quantity}`).join(','))}&return=${encodeURIComponent(returnUrl)}`;

export async function checkout(lines: CartLine[]): Promise<string | null> {
  if (!lines.length) return 'Your cart is empty.';
  try { tracker()?.beginCheckout?.(gaItems(lines)); } catch { /* tracking never blocks checkout */ }
  window.location.href = cartCheckoutUrl(lines, window.location.href);
  return null;
}
