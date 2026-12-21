import { COACHING_RATES, COACHING_LINKS, FIRST_SESSION_DISCOUNT } from '@/lib/coaching';
import { VTV } from '@/lib/vtv-links';

// Plain-language answers to what people search before booking a coach ("what is a life coach",
// "how much does a life coach cost", "life coach near me"). Facts only from coaching.ts.
// Keep in step with the FAQPage JSON-LD in coaching/index.html (12-21).
const pct = Math.round(FIRST_SESSION_DISCOUNT * 100);
const life = COACHING_RATES[0];
const re30 = COACHING_RATES[1];
const re60 = COACHING_RATES[2];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'What does a life coach do?',
    a: 'A life coach helps you get clear on what matters, decide what to do next, and follow through. It is not therapy. With Shawn, you bring the decision you are stuck on and leave with a plan.',
  },
  {
    q: 'How much does life coaching cost?',
    a: `Life coaching is $${life.price} for ${life.minutes} minutes. Real estate consulting is $${re30.price} for ${re30.minutes} minutes or $${re60.price} for ${re60.minutes} minutes. Your first session is ${pct}% off.`,
  },
  {
    q: 'Do you coach in person or online?',
    a: 'Sessions are one on one by video, so you can join from anywhere. Shawn is based in the Roanoke Valley of Virginia.',
  },
  {
    q: 'Not sure coaching is right for you?',
    a: (
      <>
        Book a free {COACHING_LINKS.freeCallMinutes}-minute call at{' '}
        <a href={COACHING_LINKS.freeCall} className="underline text-[var(--gold)]">no charge</a>, or take the{' '}
        <a href={VTV.assessment} className="underline text-[var(--gold)]">free value assessment</a> first to see where your time and value are leaking.
      </>
    ),
  },
];

export default function CoachingFAQ() {
  return (
    <section id="coaching-faq" className="py-16 bg-black text-white">
      <div className="section-container max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Questions about coaching</h2>
        <div className="space-y-3">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group rounded-xl border border-white/15 bg-white/5 p-5">
              <summary className="cursor-pointer list-none font-semibold text-lg flex justify-between gap-4">
                {q}
                <span className="text-[var(--gold)] group-open:rotate-45 transition-transform" aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-white/75 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
