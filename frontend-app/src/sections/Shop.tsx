import { useEffect, useState } from 'react';
import { ArrowRight, Check, Lock, Minus, Plus, ShoppingCart } from 'lucide-react';
import { COACHING_RATES, FIRST_SESSION_CODE } from '@/lib/coaching';
import {
  CATALOG, COACHING_SLUGS, MAX_SESSIONS, addToCart, noteViewed, cartCount, cartTotal, checkout, money, openCart,
  removeFromCart, setQuantity, useCart,
} from '@/lib/cart';

// /shop: the sales-page funnel (Shawn 2026-12-21: "a sale page funnel that allows for multiple items
// to be selected"). Every item that can be bought here sits on one page as a tick-box card. The order
// summary keeps a numbered list and the total, and one button pays for everything. It is the same
// cart as the Add to cart buttons on /books, /coaching and /memberships.


// Coaching card thumbnails (Shawn 12-21): photos already used on the site.
const COACHING_THUMB: Record<string, string> = {
  'life-coaching-60': '/brand/shawn-seated-chair.jpg',
  're-consulting-30': '/brand/real-estate-needs-work-market-ready.jpg',
  're-consulting-60': '/brand/door-business.jpg',
};

// Tier crest on each membership card: bronze, silver, gold (Shawn 12-21).
const TIER_CREST: Record<string, string> = {
  'victorypath': '/brand/vtv-crest-bronze.png',
  'value-builder': '/brand/vtv-crest-silver.png',
  'victory-vip': '/brand/vtv-crest-gold.png',
};

// Opened on their own pages (the free prompt kit is email-gated at /webinar-kit): the Command Center dashboard (commandcenter.valuetovictory.com, $97, own
// license + download) and the White-Label AI Starter Kit (assessment site, $197, portal delivery).
const DIGITAL_TOOLS = [
  { name: 'Command Center VTV', detail: 'Two-screen dashboard for Windows', price: 97, img: '/shop/command-center.jpg', alt: 'Command Center VTV on two monitors',
    blurb: 'Turns your two monitors into a command center: tasks, calendar, inbox, notes, weather and your links. No installer, no account, no subscription.',
    href: 'https://commandcenter.valuetovictory.com/?utm_source=valuetovictory&utm_medium=web&utm_campaign=shop' },
  { name: 'White-Label AI Starter Kit', detail: 'Sell AI services under your own name', price: 197, img: '/shop/white-label.jpg', alt: 'White-Label AI Starter Kit',
    blurb: '11 step-by-step files, setup prompts for every step and a setup skill to build websites, logos and short videos with AI and sell them under your own name.',
    href: 'https://assessment.valuetovictory.com/white-label?utm_source=valuetovictory&utm_medium=web&utm_campaign=shop' },
  { name: 'Top-10 AI Skill Packs', detail: 'Ready-made AI playbooks for 10 professions', price: 47, img: '/shop/skill-packs.svg', alt: 'Preview of the Top-10 AI Skill Packs',
    blurb: 'Ten playbooks with voice rules, templates, AI prompts and metrics dashboards, one per professional group. Instant download; free with Value Builder.',
    href: 'https://assessment.valuetovictory.com/professionals?utm_source=valuetovictory&utm_medium=web&utm_campaign=shop' },
  { name: 'Social Media AI Prompt Kit', detail: 'One webinar, eight posts', price: 0, img: '/shop/social-kit.jpg', alt: 'Sample posts made with the Social Media AI Prompt Kit',
    blurb: 'Turn one recorded video into a week of content: reels, a feed post, quote cards, a carousel, a LinkedIn post and an email. Copy the prompts, paste your transcript.',
    href: 'https://assessment.valuetovictory.com/webinar-kit?utm_source=valuetovictory&utm_medium=web&utm_campaign=shop' },
];

const BOOKS = [
  { slug: 'rfm-audiobook', img: '/rfm-cover.jpg', blurb: 'Running From Miracles: even when a person doesn’t see God in his or her life, He is there.' },
  { slug: 'loav-presale', img: '/loav/cover.jpg', blurb: 'The book behind the P.I.N.K. framework: how to measure what truly matters. Delivered by email.' },
];

const PLANS = [
  { monthly: 'victorypath', annual: 'victorypath-annual', blurb: 'Begin your journey to understanding value.' },
  { monthly: 'value-builder', annual: 'value-builder-annual', blurb: 'For a spouse or partner, building value together.' },
  { monthly: 'victory-vip', annual: null, blurb: 'The complete transformation experience.' },
] as const;

const Tick = ({ on }: { on: boolean }) => (
  <span
    aria-hidden="true"
    className={`flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${on ? 'bg-black border-black text-[var(--gold)]' : 'border-gray-300 bg-white'}`}
  >
    {on && <Check className="w-4 h-4" strokeWidth={3} />}
  </span>
);

const cardClass = (on: boolean) =>
  `w-full text-left rounded-2xl border-2 p-5 transition-all ${on ? 'border-black shadow-md bg-white' : 'border-[var(--border-light)] bg-white hover:border-gray-400'}`;

const Shop = () => {
  const { lines } = useCart();
  useEffect(() => { Object.keys(CATALOG).forEach(noteViewed); }, []);
  const [yearly, setYearly] = useState(() => lines.some((l) => l.slug.endsWith('-annual')));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const qty = (slug: string) => lines.find((l) => l.slug === slug)?.quantity ?? 0;
  const has = (slug: string) => qty(slug) > 0;
  const toggle = (slug: string) => (has(slug) ? removeFromCart(slug) : addToCart(slug, { open: false }));
  const total = cartTotal(lines);
  const count = cartCount(lines);
  const membership = lines.map((l) => CATALOG[l.slug]).find((p) => p?.kind === 'membership');
  const hasSession = lines.some((l) => CATALOG[l.slug]?.kind === 'session');

  // Switching monthly/yearly carries a picked plan over to the same plan on the other billing.
  const setBilling = (toYearly: boolean) => {
    setYearly(toYearly);
    const plan = PLANS.find((p) => has(p.monthly) || (p.annual && has(p.annual)));
    if (!plan) return;
    const target = toYearly ? plan.annual : plan.monthly;
    if (target && !has(target)) addToCart(target, { open: false });
  };

  const go = async () => {
    setBusy(true);
    setError('');
    const err = await checkout(lines);
    if (err) { setError(err); setBusy(false); }
  };

  return (
    <section id="shop" className="py-16 lg:py-24 bg-[var(--bg-light)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold tracking-wider uppercase text-[var(--gold-text)] mb-3">Build your order</p>
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">Pick everything you want. Pay once.</h1>
          <p className="text-lg text-[var(--text-body)]">Tick as many as you like: books, coaching sessions and a membership. Your list builds on the right, and one secure checkout covers it all.</p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          <div className="space-y-12">
            {/* 1 · Books */}
            <div>
              <h2 className="text-2xl font-bold text-black mb-1"><span className="text-[var(--gold-text)]">1.</span> Books</h2>
              <p className="text-sm text-[var(--text-body)] mb-5">Digital, delivered right after checkout.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {BOOKS.map((b) => {
                  const p = CATALOG[b.slug];
                  const on = has(b.slug);
                  return (
                    <button key={b.slug} type="button" role="checkbox" aria-checked={on} onClick={() => toggle(b.slug)} className={cardClass(on)}>
                      <div className="flex gap-4">
                        <img src={b.img} alt={`${p.name} cover`} className="w-20 h-28 object-cover rounded-md shadow flex-shrink-0" loading="lazy" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold text-black leading-snug">{p.name}</p>
                            <Tick on={on} />
                          </div>
                          <p className="text-xl font-bold text-black mt-1">{money(p.price)}</p>
                          <p className="text-sm text-[var(--text-body)] mt-2 leading-relaxed">{b.blurb}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2 · Coaching */}
            <div>
              <h2 className="text-2xl font-bold text-black mb-1"><span className="text-[var(--gold-text)]">2.</span> Coaching with Shawn</h2>
              <p className="text-sm text-[var(--text-body)] mb-5">Pick a session type, then how many. Shawn reaches out within one business day to set your time. First session? Code <strong>{FIRST_SESSION_CODE}</strong> takes 20% off at checkout.</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {COACHING_SLUGS.map((slug, i) => {
                  const r = COACHING_RATES[i];
                  const n = qty(slug);
                  const on = n > 0;
                  return (
                    <div key={slug} className={cardClass(on)}>
                      <button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(slug)} className="w-full text-left">
                        <img src={COACHING_THUMB[slug]} alt={r.name} aria-hidden="true" loading="lazy" className={`w-full aspect-[16/9] object-cover rounded-lg mb-3 ${slug === 'life-coaching-60' ? 'object-[50%_15%]' : ''}`} />
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-black leading-snug">{r.name}</p>
                          <Tick on={on} />
                        </div>
                        <p className="text-sm text-[var(--text-body)] mt-1">{r.minutes}-minute session</p>
                        <p className="text-xl font-bold text-black mt-3">{money(r.price)}<span className="text-sm font-normal text-[var(--text-body)]"> / session</span></p>
                      </button>
                      {on && (
                        <div className="flex items-center gap-2 mt-4" role="group" aria-label={`How many ${r.name} sessions`}>
                          <button type="button" onClick={() => (n <= 1 ? removeFromCart(slug) : setQuantity(slug, n - 1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center" aria-label="One fewer session"><Minus className="w-4 h-4" /></button>
                          <span className="w-6 text-center font-semibold" aria-live="polite">{n}</span>
                          <button type="button" onClick={() => setQuantity(slug, n + 1)} disabled={n >= MAX_SESSIONS} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-40" aria-label="One more session"><Plus className="w-4 h-4" /></button>
                          <span className="text-xs text-[var(--text-body)]">{n === 1 ? 'session' : 'sessions'}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3 · Membership (optional, one per order) */}
            <div>
              <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-2xl font-bold text-black mb-1"><span className="text-[var(--gold-text)]">3.</span> Membership <span className="text-base font-normal text-[var(--text-body)]">(optional, pick one)</span></h2>
                  <p className="text-sm text-[var(--text-body)]">Renews automatically until you cancel. Cancel anytime in your member portal.</p>
                </div>
                <div className="inline-flex rounded-full bg-white border border-[var(--border-light)] p-1" role="radiogroup" aria-label="Billing">
                  {[false, true].map((y) => (
                    <button key={String(y)} type="button" role="radio" aria-checked={yearly === y} onClick={() => setBilling(y)}
                      className={`px-4 py-1.5 rounded-full text-sm font-semibold ${yearly === y ? 'bg-black text-white' : 'text-black'}`}>
                      {y ? 'Yearly' : 'Monthly'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4" role="radiogroup" aria-label="Membership plan">
                {PLANS.map((plan) => {
                  const slug = yearly && plan.annual ? plan.annual : plan.monthly;
                  const p = CATALOG[slug];
                  const on = has(slug);
                  const monthlyOnly = yearly && !plan.annual;
                  return (
                    <button key={plan.monthly} type="button" role="radio" aria-checked={on} onClick={() => toggle(slug)} className={cardClass(on)}>
                      <div className="flex items-start justify-between gap-2">
                        <img src={TIER_CREST[plan.monthly]} alt={`${p.name} crest`} aria-hidden="true" width="56" height="56" loading="lazy" className="w-14 h-14 object-contain drop-shadow-md" />
                        <Tick on={on} />
                      </div>
                      <p className="font-semibold text-black leading-snug mt-2">{p.name.replace(' membership', '')}</p>
                      <p className="text-xl font-bold text-black mt-2">{money(p.price)}<span className="text-sm font-normal text-[var(--text-body)]">/{p.interval === 'month' ? 'mo' : 'yr'}</span></p>
                      <p className="text-xs text-[var(--text-body)] mt-1">{monthlyOnly ? 'Monthly only' : p.detail}</p>
                      <p className="text-sm text-[var(--text-body)] mt-3 leading-relaxed">{plan.blurb}</p>
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-[var(--text-body)] mt-4">
                Want the full feature list first? <a href="/memberships#subscriptions" className="font-semibold text-black underline underline-offset-2">Compare the plans</a>.
              </p>
            </div>

            {/* 4. Digital tools: each has its own checkout, license and delivery, so they open their own page (Shawn 12-21). */}
            <div>
              <h2 className="text-2xl font-bold text-black mb-1"><span className="text-[var(--gold-text)]">4.</span> Digital tools <span className="text-base font-normal text-[var(--text-body)]">(each opens its own page)</span></h2>
              <p className="text-sm text-[var(--text-body)] mb-5">Paid tools have their own checkout and download (all sales final). The prompt kit is free with your name and email.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {DIGITAL_TOOLS.map((t) => (
                  <a key={t.name} href={t.href} className="group rounded-2xl border-2 border-[var(--border-light)] bg-white overflow-hidden flex flex-col hover:border-black hover:shadow-md transition-all">
                    <div className="aspect-[16/9] bg-[#0b1220] overflow-hidden">
                      <img src={t.img} alt={t.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                    <div className="mb-3">
                      <p className="font-semibold text-black leading-tight">{t.name}</p>
                      <p className="text-xs text-[var(--text-body)]">{t.detail}</p>
                    </div>
                    <p className="text-sm text-[var(--text-body)] mb-4 flex-1">{t.blurb}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xl font-bold text-black">{t.price ? <>${t.price}<span className="text-sm font-normal text-[var(--text-body)]"> one time</span></> : <span className="text-[var(--gold-text)]">Free</span>}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--burgundy)]">{t.price ? 'See it and buy' : 'Get it free'} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
                    </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <aside className="lg:sticky lg:top-24 rounded-2xl bg-white border border-[var(--border-light)] shadow-sm" aria-label="Your order">
            <div className="p-5 border-b border-[var(--border-light)]">
              <h2 className="flex items-center gap-2 text-xl font-bold text-black"><ShoppingCart className="w-5 h-5" /> Your order</h2>
              <p className="text-sm text-[var(--text-body)]">{count ? `${count} ${count === 1 ? 'item' : 'items'}` : 'Nothing picked yet'}</p>
            </div>
            <div className="p-5">
              {lines.length === 0 ? (
                <p className="text-sm text-[var(--text-body)]">Tick anything on the left and it shows up here.</p>
              ) : (
                <ol className="space-y-3" aria-label="Items in your order">
                  {lines.map((l, i) => {
                    const p = CATALOG[l.slug];
                    return (
                      <li key={l.slug} className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-[var(--gold)] text-xs font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between gap-2">
                            <p className="text-sm font-semibold text-black leading-snug">{p.name}{l.quantity > 1 ? ` × ${l.quantity}` : ''}</p>
                            <p className="text-sm font-semibold text-black whitespace-nowrap">{money(p.price * l.quantity)}{p.interval ? `/${p.interval === 'month' ? 'mo' : 'yr'}` : ''}</p>
                          </div>
                          <button type="button" onClick={() => removeFromCart(l.slug)} className="text-xs text-[var(--text-body)] hover:text-[var(--burgundy)]" aria-label={`Remove ${p.name}`}>Remove</button>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
            <div className="p-5 border-t border-[var(--border-light)] bg-[var(--bg-light)] rounded-b-2xl space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-black">Total today</span>
                <span className="text-2xl font-bold text-black">{money(total)}</span>
              </div>
              {membership && (
                <p className="text-xs text-[var(--text-body)] leading-relaxed">{membership.name} renews automatically at {money(membership.price)} every {membership.interval} until you cancel.</p>
              )}
              {hasSession && (
                <p className="text-xs text-[var(--text-body)] leading-relaxed">First coaching session? Enter <strong>{FIRST_SESSION_CODE}</strong> at checkout for 20% off.</p>
              )}
              {error && <p role="alert" className="text-sm text-[var(--burgundy)]">{error}</p>}
              <button type="button" onClick={go} disabled={busy || lines.length === 0} className="btn-primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-50">
                {busy ? 'Opening secure checkout…' : <>Checkout <ArrowRight className="w-5 h-5" /></>}
              </button>
              <p className="flex items-center justify-center gap-1 text-xs text-[var(--text-body)]"><Lock className="w-3.5 h-3.5" /> Secure checkout by Stripe</p>
            </div>
          </aside>
        </div>
      </div>

      {/* Phones: the summary is below the cards, so keep the total and checkout in reach. */}
      {lines.length > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[var(--border-light)] shadow-[0_-4px_12px_rgba(0,0,0,0.08)] px-4 py-3 flex items-center gap-3">
          <div className="flex-1">
            <p className="text-xs text-[var(--text-body)]">{count} {count === 1 ? 'item' : 'items'}</p>
            <p className="text-lg font-bold text-black">{money(total)}</p>
          </div>
          <button type="button" onClick={openCart} className="btn-primary inline-flex items-center gap-2">Review &amp; checkout <ArrowRight className="w-4 h-4" /></button>
        </div>
      )}
    </section>
  );
};

export default Shop;
