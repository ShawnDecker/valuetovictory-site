import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Trash2, Lock, ArrowRight } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { FIRST_SESSION_CODE } from '@/lib/coaching';
import {
  CATALOG, MAX_SESSIONS, cartCount, cartTotal, checkout, closeCart, money, removeFromCart, setQuantity, useCart,
} from '@/lib/cart';
import { PAGES } from '@/lib/site-pages';

// The checkout sheet: every item the visitor clicked, numbered 1, 2, 3, with one Checkout button.
const CartSheet = () => {
  const { lines, open, notice } = useCart();
  const page = typeof document !== 'undefined' ? document.body.dataset.page : undefined;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const total = cartTotal(lines);
  const membership = lines.map((l) => CATALOG[l.slug]).find((p) => p?.kind === 'membership');
  const hasSession = lines.some((l) => CATALOG[l.slug]?.kind === 'session');

  const go = async () => {
    setBusy(true);
    setError('');
    const err = await checkout(lines);
    if (err) { setError(err); setBusy(false); }
  };

  return (
    <Sheet open={open} onOpenChange={(o) => { if (!o) { closeCart(); setError(''); } }}>
      <SheetContent side="right" className="w-full sm:max-w-md bg-white gap-0 p-0" aria-describedby="cart-desc">
        <SheetHeader className="border-b border-[var(--border-light)] p-5">
          <SheetTitle className="flex items-center gap-2 text-xl text-black">
            <ShoppingCart className="w-5 h-5" /> Your cart
            {lines.length > 0 && <span className="text-sm font-normal text-[var(--text-body)]">({cartCount(lines)} {cartCount(lines) === 1 ? 'item' : 'items'})</span>}
          </SheetTitle>
          <SheetDescription id="cart-desc" className="text-[var(--text-body)]">
            Everything you picked, in one checkout.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5">
          {notice && <p role="status" className="mb-4 rounded-lg bg-[var(--gold)]/15 px-3 py-2 text-sm text-black">{notice}</p>}

          {lines.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-[var(--text-body)] mb-6">Your cart is empty.</p>
              <div className="flex flex-col gap-2 max-w-xs mx-auto">
                <a href={PAGES.shop} onClick={closeCart} className="btn-primary">See everything in one place</a>
                <a href={PAGES.books} onClick={closeCart} className="btn-secondary">Browse the books</a>
                <a href={PAGES.coaching} onClick={closeCart} className="btn-secondary">See coaching rates</a>
                <a href={PAGES.memberships} onClick={closeCart} className="btn-secondary">Compare memberships</a>
              </div>
            </div>
          ) : (
            <ol className="space-y-3" aria-label="Items in your cart">
              {lines.map((line, i) => {
                const p = CATALOG[line.slug];
                return (
                  <li key={line.slug} className="flex gap-3 rounded-xl border border-[var(--border-light)] p-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-black text-[var(--gold)] text-sm font-bold flex items-center justify-center" aria-hidden="true">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-black leading-snug">{p.name}</p>
                        <p className="font-semibold text-black whitespace-nowrap">
                          {money(p.price * line.quantity)}{p.interval ? <span className="text-xs font-normal text-[var(--text-body)]">/{p.interval === 'month' ? 'mo' : 'yr'}</span> : null}
                        </p>
                      </div>
                      <p className="text-xs text-[var(--text-body)] mt-0.5">{p.detail}</p>
                      <div className="flex items-center justify-between mt-3">
                        {p.kind === 'session' ? (
                          <div className="flex items-center gap-2" role="group" aria-label={`Sessions of ${p.name}`}>
                            <button type="button" onClick={() => setQuantity(line.slug, line.quantity - 1)} disabled={line.quantity <= 1} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-40" aria-label="One fewer session"><Minus className="w-4 h-4" /></button>
                            <span className="w-6 text-center text-sm font-semibold" aria-live="polite">{line.quantity}</span>
                            <button type="button" onClick={() => setQuantity(line.slug, line.quantity + 1)} disabled={line.quantity >= MAX_SESSIONS} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-40" aria-label="One more session"><Plus className="w-4 h-4" /></button>
                            <span className="text-xs text-[var(--text-body)]">{line.quantity === 1 ? 'session' : 'sessions'}</span>
                          </div>
                        ) : <span />}
                        <button type="button" onClick={() => removeFromCart(line.slug)} className="inline-flex items-center gap-1 text-xs text-[var(--text-body)] hover:text-[var(--burgundy)]" aria-label={`Remove ${p.name}`}>
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-[var(--border-light)] p-5 space-y-3 bg-[var(--bg-light)]">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold text-black">Total today</span>
              <span className="text-2xl font-bold text-black">{money(total)}</span>
            </div>
            {membership && (
              <p className="text-xs text-[var(--text-body)] leading-relaxed">
                {membership.name} renews automatically at {money(membership.price)} every {membership.interval} until you cancel. Cancel anytime in your member portal.
              </p>
            )}
            {hasSession && (
              <p className="text-xs text-[var(--text-body)] leading-relaxed">
                First coaching session? Enter code <strong>{FIRST_SESSION_CODE}</strong> at checkout for 20% off. Shawn will reach out to set your time.
              </p>
            )}
            {error && <p role="alert" className="text-sm text-[var(--burgundy)]">{error}</p>}
            <button type="button" onClick={go} disabled={busy} className="btn-primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-60">
              {busy ? 'Opening secure checkout…' : <>Checkout <ArrowRight className="w-5 h-5" /></>}
            </button>
            {page === 'shop'
              ? <button type="button" onClick={closeCart} className="w-full text-sm font-semibold text-black hover:text-[var(--gold-text)]">Keep picking</button>
              : <a href={PAGES.shop} onClick={closeCart} className="block w-full text-center text-sm font-semibold text-black hover:text-[var(--gold-text)]">Add more: see everything in one place</a>}
            <p className="flex items-center justify-center gap-1 text-xs text-[var(--text-body)]"><Lock className="w-3.5 h-3.5" /> Secure checkout by Stripe</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartSheet;
