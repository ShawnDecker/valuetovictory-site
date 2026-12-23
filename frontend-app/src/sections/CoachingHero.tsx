import { CalendarCheck, Check } from 'lucide-react';
import { COACHING_LINKS, COACHING_RATES, FIRST_SESSION_DISCOUNT } from '@/lib/coaching';
import { goToSection } from '@/lib/site-pages';

// /coaching header: Shawn's real studio portrait (photo A, picked 2026-11-27) on black, with the offer.
const lowest = Math.min(...COACHING_RATES.map((r) => r.price));

const CoachingHero = () => (
  <section aria-labelledby="coaching-hero-title" className="relative w-full overflow-hidden bg-black text-white">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -left-40 top-1/3 w-[420px] h-[420px] rounded-full bg-[var(--burgundy)] opacity-25 blur-3xl" />
      <div className="absolute right-1/4 -bottom-40 w-[360px] h-[360px] rounded-full bg-[var(--gold)] opacity-15 blur-3xl" />
    </div>
    <div className="section-container relative z-10 grid lg:grid-cols-2 gap-10 items-center py-14 lg:py-20">
      <div>
        <div className="inline-flex items-center gap-2 mb-5">
          <div className="w-8 h-[2px] shrink-0 bg-[var(--gold)]" />
          <span className="text-sm font-semibold uppercase tracking-wider text-[var(--gold)]">Life coaching in Roanoke, Smith Mountain Lake and online</span>
        </div>
        <h1 id="coaching-hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
          One hour can change <span className="text-[var(--gold-text)]">what you do next.</span>
        </h1>
        <p className="text-lg text-white/75 mb-7 max-w-xl">
          Life coaching and real estate consulting, one on one with Shawn E. Decker. Bring the decision you are stuck on and leave with a plan. Coaching for individuals, couples and business owners, with a faith-based option if you want it.
        </p>
        <ul className="space-y-2 mb-8 text-white/80">
          {[`Sessions from $${lowest}`, `Your first session is ${Math.round(FIRST_SESSION_DISCOUNT * 100)}% off`, `Not sure yet? A free ${COACHING_LINKS.freeCallMinutes}-minute call`].map((t) => (
            <li key={t} className="flex items-center gap-2"><Check className="w-5 h-5 text-[var(--gold)]" />{t}</li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href={COACHING_LINKS.freeCall} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[var(--gold)] text-black font-semibold rounded-xl hover:bg-[var(--gold-dark)] transition-colors">
            <CalendarCheck className="w-5 h-5" /> Book a free {COACHING_LINKS.freeCallMinutes}-minute call
          </a>
          <a href="#coaching-prices" onClick={(e) => goToSection('coaching-prices', e)} className="inline-flex items-center justify-center px-7 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
            See the rates
          </a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="absolute inset-6 rounded-[2rem] border border-[var(--gold)]/40 translate-x-4 translate-y-4" aria-hidden="true" />
        <img
          src="/brand/shawn-coaching-studio.jpg"
          alt="Shawn E. Decker, coach and author"
          width={900}
          height={885}
          className="relative w-full rounded-[2rem] shadow-2xl object-cover"
        />
        <div className="absolute left-4 bottom-4 sm:-left-4 sm:bottom-8 bg-white text-black rounded-xl px-4 py-3 shadow-xl">
          <div className="text-xs uppercase tracking-wider text-[var(--burgundy)] font-semibold">Shawn E. Decker</div>
          <div className="text-sm font-semibold">Coach · Author of two books</div>
        </div>
      </div>
    </div>
  </section>
);

export default CoachingHero;
