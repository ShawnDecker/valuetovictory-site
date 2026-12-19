import { ArrowRight, CalendarCheck, CreditCard } from 'lucide-react';
import { COACHING_LINKS, COACHING_RATES, FIRST_SESSION_CODE, FIRST_SESSION_DISCOUNT, firstSessionPrice } from '@/lib/coaching';
import { go } from '@/lib/vtv-links';

// /coaching: the rate card and the free call, right under the Six Paths.
const CoachingPrices = () => (
  <section id="coaching-prices" aria-labelledby="coaching-prices-title" className="relative w-full py-16 lg:py-24 bg-[var(--bg-light)]">
    <div className="section-container">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-8 h-[2px] bg-[var(--gold)]" />
          <span className="text-sm font-semibold uppercase tracking-wider text-[var(--gold-text)]">Rates</span>
          <div className="w-8 h-[2px] bg-[var(--gold)]" />
        </div>
        <h2 id="coaching-prices-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
          Work with Shawn <span className="text-gradient">one on one</span>
        </h2>
        <p className="text-lg text-[var(--text-body)]">
          Your first session is {Math.round(FIRST_SESSION_DISCOUNT * 100)}% off. Members save more on every session.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
        {COACHING_RATES.map((r) => (
          <div key={`${r.name}-${r.minutes}`} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col">
            {r.name.startsWith('Real Estate') ? (
              // Needs Work vs Market-Ready house (Shawn 12-19).
              <img src="/brand/real-estate-needs-work-market-ready.jpg" alt="" aria-hidden="true" width={1200} height={805} loading="lazy" className="w-full aspect-[3/2] object-cover object-center bg-[#1b1d22]" />
            ) : (
              <img src="/brand/shawn-seated-chair.jpg" alt="" aria-hidden="true" width={1000} height={1000} loading="lazy" className="w-full aspect-[3/2] object-cover object-[50%_35%] bg-black" />
            )}
            <div className="p-7 border-t-[3px] border-t-[var(--burgundy)] flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-black mb-1">{r.name}</h3>
            <p className="text-sm text-[var(--text-body)] mb-5">{r.minutes} minutes</p>
            <div className="text-4xl font-bold text-black mb-1">${r.price}</div>
            <p className="text-sm text-[var(--gold-text)] font-semibold mb-6">${firstSessionPrice(r.price)} for your first session</p>
            <a
              href={r.payUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-auto w-full inline-flex items-center justify-center gap-2"
              aria-label={`Book and pay: ${r.name}, ${r.minutes} minutes, $${r.price}`}
            >
              <CreditCard className="w-5 h-5" /> Book &amp; pay
            </a>
            <p className="text-xs text-[var(--text-body)] mt-2 text-center">First session? Use code <strong>{FIRST_SESSION_CODE}</strong> at checkout.</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button onClick={() => window.open(COACHING_LINKS.freeCall, '_blank', 'noopener')} className="btn-primary inline-flex items-center justify-center gap-2">
          <CalendarCheck className="w-5 h-5" />
          Book a free {COACHING_LINKS.freeCallMinutes}-minute call
        </button>
        <button onClick={() => go(COACHING_LINKS.fullPage)} className="btn-secondary inline-flex items-center justify-center gap-2">
          Full coaching details and member discounts <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  </section>
);

export default CoachingPrices;
