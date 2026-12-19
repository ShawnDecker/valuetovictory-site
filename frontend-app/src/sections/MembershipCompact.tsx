import { ArrowRight, Crown } from 'lucide-react';
import { MEMBERSHIP_TIERS } from '@/lib/membership';
import { PAGES } from '@/lib/site-pages';
import { go } from '@/lib/vtv-links';

// Coaching page: membership, smaller, under the coaching offer (members save 10/15/20% on sessions).
const MembershipCompact = () => (
  <section aria-labelledby="coaching-membership-title" className="relative w-full py-14 lg:py-16 bg-white border-t border-[var(--border-light)]">
    <div className="section-container">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 max-w-5xl mx-auto mb-7">
        <div>
          <div className="inline-flex items-center gap-2 mb-2 text-[var(--burgundy)]">
            <Crown className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em]">Membership</span>
          </div>
          <h2 id="coaching-membership-title" className="text-2xl sm:text-3xl font-bold text-black">Members save on every session</h2>
        </div>
        <a href={PAGES.memberships} className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-[var(--gold-text)]">
          Compare all plans <ArrowRight className="w-4 h-4" />
        </a>
      </div>
      <div className="grid sm:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {MEMBERSHIP_TIERS.map((t) => (
          <button
            key={t.name}
            onClick={() => go(t.href)}
            className="group text-left rounded-xl border border-[var(--border-light)] p-5 hover:border-[var(--gold)] hover:shadow-md transition-all"
          >
            <div className="flex items-baseline justify-between gap-2 mb-1">
              <span className="font-bold text-black">{t.name}</span>
              <span className="text-sm text-black"><strong>${t.price}</strong>/mo</span>
            </div>
            <p className="text-xs text-[var(--text-body)] mb-3">{t.line}</p>
            <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-[var(--gold)]/15 text-[var(--gold-text)]">
              {t.coachingDiscount}% off coaching
            </span>
          </button>
        ))}
      </div>
    </div>
  </section>
);

export default MembershipCompact;
